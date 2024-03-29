const express = require('express');
const multer = require('multer');
const handler = require('../handlers/file');

const file = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

file.get('/', (req, res) => {
    res.send('File Handling');
  });

file.get('/fetch', handler.get_blob);

file.post('/upload', upload.single('file'), handler.upload);

file.post('/bulkupload', upload.array('file'), handler.bulk_upload);

file.delete('/delete', handler.delete);

file.put('/update', upload.single('file'), handler.update);

file.get('/extract', upload.single('file'), handler.extract)

module.exports = file;