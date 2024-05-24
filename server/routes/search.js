const express = require('express');
const handler = require('../handlers/search');
const search = express.Router();

search.get('/', (req, res) => {
    res.send('Search Service');
  });

search.post('/analyze', handler.analyze)

search.post('/profile', handler.profile)

module.exports = search;