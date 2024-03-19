const { recognizeEntities, insertProfile } = require('./common');
const fs = require('fs');
const pdf = require('pdf-parse');
const axios = require('axios');
const {containerClient, blobUrl} = require('../config/azure');

async function streamToBuffer(readableStream) {
    return new Promise((resolve, reject) => {
      const chunks = [];
      readableStream.on("data", (data) => {
        chunks.push(data instanceof Buffer ? data : Buffer.from(data));
      });
      readableStream.on("end", () => {
        resolve(Buffer.concat(chunks));
      });
      readableStream.on("error", reject);
    });
  }

async function fetchBlobNames(){
    let i=0;
    const blobNames=[];
    const blobs = containerClient.listBlobsFlat();
        for await (const blob of blobs) {
            blobNames.push(blob.name);
        }
    return blobNames;
}

async function blobDownload(blobName){
    const blobClient = containerClient.getBlobClient(blobName);
    const downloadBlockBlobResponse = await blobClient.download();
    const downloadedBuffer = (
        await streamToBuffer(downloadBlockBlobResponse.readableStreamBody)
    );
    console.log(blobName);
    return downloadedBuffer;
}

async function blobUpload(file, blobName){
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);
    const uploadBlobResponse = await blockBlobClient.uploadData(file.buffer);
    //console.log(uploadBlobResponse.requestId);
    return file.originalname+" uploaded sucessfully";
}

async function blobDelete(blobName){
    const blobClient = containerClient.getBlobClient(blobName);
    await blobClient.delete({deleteSnapshots: 'include'});
}

async function extractTextFromPDF(fileBuffer) {
    try {
      const data = await pdf(fileBuffer);
      return data.text.replace(/\s+/g, ' ');
    } catch (error) {
      throw error;
    }
}

module.exports = {
    upload(req, res, next) {
        extractTextFromPDF(req.file.buffer)
        .then((extractedText)=>{
            if(extractedText.trim()!=''){
                recognizeEntities(extractedText)
                //blobUpload(req.file)
                .then((profile)=>{
                    insertProfile(profile, req.file.originalname)
                    //recognizeEntities(extractedText)
                    .then((blobName)=>{
                        if(!blobName.includes("already been uploaded")){
                            blobUpload(req.file, blobName)
                            //insertProfile(profile, req.file.originalname)
                            .then((result)=>{
                                res.send(result);
                            })
                            .catch((err)=>{
                                res.send(err)
                            });
                        }
                        else{
                            res.send(blobName);
                        }
                    })
                    .catch((err)=>{
                        res.send(err)
                    });
                })
                .catch((err)=>{
                    res.send(err)
                });
            }
            else{
                res.send('File not supported')
            }
        })
        .catch((err)=>{
            res.send(err)
        });
    },

    bulk_upload(req,res,next){
        let count = req.files.length;
        const uploadedFiles = [];
        const rejectedFiles = [];
        const alreadyUploadedFiles = [];
        for(const file of req.files){
            extractTextFromPDF(file.buffer)
            .then((extractedText)=>{
                if(extractedText.trim()!=''){
                    recognizeEntities(extractedText)
                    //blobUpload(file)
                    .then((profile)=>{
                        insertProfile(profile, file.originalname)
                        //recognizeEntities(extractedText)
                        .then((blobName)=>{
                            if(!blobName.includes("already been uploaded")){
                                blobUpload(file, blobName)
                                .then((result)=>{
                                    uploadedFiles.push(file.originalname);
                                    if(count==0){
                                        res.send({uploadedFiles: uploadedFiles, alreadyUploadedFiles: alreadyUploadedFiles, rejectedFiles: rejectedFiles});
                                    }
                                })
                                .catch((err)=>{
                                    res.send(err)
                                });
                            }
                            else{
                                alreadyUploadedFiles.push(file.originalname);
                                if(count==0){
                                    res.send({uploadedFiles: uploadedFiles, alreadyUploadedFiles: alreadyUploadedFiles, rejectedFiles: rejectedFiles});
                                }
                            }
                            //overallEntities.push({'url': blobUrl , 'file': file.originalname, 'result': entities})
                            count--;
                            console.log(count + "||" + file.originalname);
                        })
                        .catch((err)=>{
                            res.send(err)
                        });
                    })
                    .catch((err)=>{
                        res.send(err)
                    });
                }
                else{
                    rejectedFiles.push(file.originalname)
                    count--;
                    console.log(count + "||" + file.originalname);
                    if(count==0){
                        res.send({uploadedFiles: uploadedFiles, alreadyUploadedFiles: alreadyUploadedFiles, rejectedFiles: rejectedFiles});
                    }
                }
            })
            .catch((err)=>{
                res.send(err)
            });
        }
    },

    get_blob(req, res, next) {
        blobDownload(req.query.blobName)
        .then((blobBuffer)=>{
            res.set('Content-Type', 'application/pdf');
            res.set('Content-Disposition', `inline; filename=${req.query.blobName}`);
            res.send(blobBuffer);
        })
        .catch(error => {
            console.error('Error:', error);
            res.status(500).send('Internal Server Error During Downloading Blob');});
    },

    get_all_blobs(req, res, next){
        fetchBlobNames()
        .then((blobNames)=>{res.send(blobNames);})
    },

    delete(req, res, next) {
        blobDelete(req.body.blobName)
        .then(()=>{
            res.send(req.body.blobName+' deleted successfully');
        })
    }
}