const express = require('express');
const handler = require('../handlers/search');
const search = express.Router();

search.get('/', (req, res) => {
    res.send('Search Service');
  });

search.get('/analyze', handler.analyze)

search.get('/profile', handler.profile)

module.exports = search;