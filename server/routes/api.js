const express = require("express");
const api = express.Router();

api.use('/file', require('./file'));
api.use('/search', require('./search'));
api.use('/entity', require('./entity'));

api.get('/', (req, res) => {
    res.send('Welcome to the API!');
});

module.exports = api;