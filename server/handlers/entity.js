const fs = require('fs');
const pdf = require('pdf-parse');
const axios = require('axios');
const {analyzeTextCommon} = require('./common');

function splitParagraph(text, maxLength) {
    const words = text.split(' ');
    let currentElement = '';
    const elements = [];

    for (const word of words) {
        const potentialElement = `${currentElement} ${word}`.trim();

        if (potentialElement.length <= maxLength) {
            currentElement = potentialElement;
        } else {
            elements.push(currentElement);
            currentElement = word;
        }
    }

    if (currentElement.length > 0) {
        elements.push(currentElement);
    }

    return elements;
}

async function extractTextFromPDF(filePath) {
    let response, dataBuffer;
    try {
    //online source
    if(filePath.startsWith('http')){
        response = await axios.get(filePath, { responseType: 'arraybuffer' });
        dataBuffer = Buffer.from(response.data);
    }
    //local file
    else{
        dataBuffer = fs.readFileSync(filePath);
    }
      const data = await pdf(dataBuffer);
      const text = data.text.replace(/\s+/g, ' ');
      return splitParagraph(text,5120);
    } catch (error) {
      throw error;
    }
}

module.exports = {
    extract(req, res, next) {
        extractTextFromPDF(req.body.url)
        .then((text)=>{
            analyzeTextCommon(text)
            .then((result)=>{res.send(result)})
            .catch(error => {
                console.error('Error:', error);
                res.status(500).send('Internal Server Error During Entity Recognition');});
            console.log(text);
        })
        .catch(error => {
            console.error('Error:', error);
            res.status(500).send('Internal Server Error During Text Extraction');});
    }
}