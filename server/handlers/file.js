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
    return file.originalname;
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
                .then((profile)=>{
                    insertProfile(profile, req.file.originalname)
                    .then((blobName)=>{
                        if(!blobName.includes("already been uploaded")){
                            blobUpload(req.file, blobName)
                            .then((result)=>{
                                res.send(result+" uploaded sucessfully");
                            })
                            .catch((err)=>{
                                res.status(500).send(err)
                            });
                        }
                        else{
                            res.send(blobName);
                        }
                    })
                    .catch((err)=>{
                        res.status(500).send(err)
                    });
                })
                .catch((err)=>{
                    res.status(500).send(err)
                });
            }
            else{
                res.status(400).send('File not supported')
            }
        })
        .catch((err)=>{
            res.status(500).send(err)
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
                    .then((profile)=>{
                        insertProfile(profile, file.originalname)
                        .then((blobName)=>{
                            if(!blobName.includes("already been uploaded")){
                                blobUpload(file, blobName)
                                .then((result)=>{
                                    count--;
                                    uploadedFiles.push(file.originalname);
                                    if(count==0){
                                        res.send({uploadedFiles: uploadedFiles, alreadyUploadedFiles: alreadyUploadedFiles, rejectedFiles: rejectedFiles});
                                    }
                                })
                                .catch((err)=>{
                                    res.status(500).send(err)
                                });
                            }
                            else{
                                count--;
                                alreadyUploadedFiles.push(file.originalname);
                                if(count==0){
                                    res.send({uploadedFiles: uploadedFiles, alreadyUploadedFiles: alreadyUploadedFiles, rejectedFiles: rejectedFiles});
                                }
                            }
                            console.log(count + "||" + file.originalname);
                        })
                        .catch((err)=>{
                            res.status(500).send(err)
                        });
                    })
                    .catch((err)=>{
                        res.status(500).send(err)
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
                res.status(500).send(err)
            });
        }
    },

    get_blob(req, res, next) {
        if(req.query.blobname){
            blobDownload(req.query.blobname)
            .then((blobBuffer)=>{
                res.set('Content-Type', 'application/pdf');
                res.set('Content-Disposition', `inline; filename=${req.query.blobname}`);
                res.send(blobBuffer);
            })
            .catch(error => {
                console.error('Error:', error);
                res.status(404).send('Blob not found!!!');
            });
        }
        else{
            fetchBlobNames()
            .then((blobNames)=>{
                res.send(blobNames);
            })
            .catch(error => {
                console.error('Error:', error);
                res.status(500).send(error);
            });
        }
    },

    delete(req, res, next) {
        blobDelete(req.body.blobname)
        .then(()=>{
            res.send(req.body.blobname+' deleted successfully');
        })
        .catch(error => {
            console.error('Error:', error);
            res.status(404).send(`Blobname:"${req.body.blobname}" not found.`);});
    },

    update(req, res, next) {
        if(req.file){
            blobUpload(req.file, req.query.blobname)
            .then((result)=>{
                res.send(result+" updated sucessfully");
            })
            .catch((err)=>{
                res.status(500).send(err)
            });
        }
        else{
            res.status(400).send("Bad Request")
        }
    }
}