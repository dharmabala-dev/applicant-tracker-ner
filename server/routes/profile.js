const express = require('express');
const multer = require('multer');
const handler = require('../handlers/profile');

const profile = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

profile.get('/', (req, res) => {
    res.send('Profile Service');
  });

profile.get('/get', handler.getprofile)

profile.delete('/delete/:id', handler.deleteprofile)

profile.put('/update/:id', upload.single('file'), handler.updateprofile)

profile.put('/edit/:id', handler.editprofile)

profile.get('/metrics', handler.getmetrics)

module.exports = profile;