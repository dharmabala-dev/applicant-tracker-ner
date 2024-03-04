const { recognizeEntities } = require('./common');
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

async function blobUpload(file){
    const blockBlobClient = containerClient.getBlockBlobClient(file.originalname);
    const uploadBlobResponse = await blockBlobClient.uploadData(file.buffer);
    console.log(uploadBlobResponse.requestId);
    return blobUrl+file.originalname;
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
                blobUpload(req.file)
                .then((blobUrl)=>{
                    recognizeEntities(extractedText)
                    .then((entities)=>{
                    res.send({'url': blobUrl , 'file': req.file.originalname, 'result': entities});
                });
                })
            }
            else{
                res.send('File not supported')
            }
        });
    },

    bulk_upload(req,res,next){
        let count = req.files.length;
        const overallEntities = [];
        for(const file of req.files){
            extractTextFromPDF(file.buffer)
            .then((extractedText)=>{
                if(extractedText.trim()!=''){
                    blobUpload(file)
                    .then((blobUrl)=>{
                        recognizeEntities(extractedText)
                        .then((entities)=>{
                            overallEntities.push({'url': blobUrl , 'file': file.originalname, 'result': entities})
                            count--;
                            if(count==0){
                                res.send(overallEntities);
                            }
                        });
                    })
                }
                else{
                    overallEntities.push({'file': file.originalname , 'result' : 'unsupported file'})
                    count--;
                    console.log(count);
                    if(count==0){
                    res.send(overallEntities);
                    }
                }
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