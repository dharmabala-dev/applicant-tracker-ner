const express = require('express');
const handler = require('../handlers/file');
const file = express.Router();

file.get('/', (req, res) => {
    res.send('File Handling');
  });

file.get('/fetch', handler.get_by_url);

file.post('/upload', handler.upload);

file.delete('/delete', handler.delete);

module.exports = file;