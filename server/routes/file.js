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

file.get('/fetchall', handler.get_all_blobs);

file.post('/upload', upload.single('file'), handler.upload);

file.post('/bulkupload', upload.array('file'), handler.bulk_upload);

file.delete('/delete', handler.delete);

module.exports = file;