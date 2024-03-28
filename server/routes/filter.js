const express = require('express');
const handler = require('../handlers/filter');
const filter = express.Router();

filter.get('/', (req, res) => {
    res.send('Filter Service');
  });

filter.get('/skill', handler.skill)

filter.get('/role', handler.role)

module.exports = filter;