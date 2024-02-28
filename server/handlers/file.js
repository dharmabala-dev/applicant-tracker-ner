const { recognizeEntities } = require('./common');
const fs = require('fs');
const pdf = require('pdf-parse');
const axios = require('axios');

async function extractTextFromPDF(filePath) {
    try {
      const data = await pdf(filePath);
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
                //Upload to blob happens here (for single upload)
                //.....
                recognizeEntities(extractedText)
                .then((entities)=>{
                    res.send({'url': 'blobURL' , 'file': req.file.originalname, 'result': entities});
                });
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
                    //Upload to blob happens here (for single upload)
                    //.....
                    recognizeEntities(extractedText)
                    .then((entities)=>{
                        overallEntities.push({'url': 'blobURL', 'file': file.originalname , 'result' : entities})
                        count--;
                        if(count==0){
                        res.send(overallEntities);
                        }
                    });
                }
                else{
                    overallEntities.push({'file': file.originalname , 'result' : 'unsupported file'})
                    count--;
                    if(count==0){
                    res.send(overallEntities);
                    }
                }
            });
        }
    },

    get_by_url(req, res, next) {
        res.send('Document Fetching')
    },

    delete(req, res, next) {
        res.send('Document Deletion')
    }
}