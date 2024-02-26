const express = require('express');
const handler = require('../handlers/entity');
const entity = express.Router();

entity.get('/', (req, res) => {
    res.send('Entity Recognition');
  });

entity.get('/extract', handler.extract);

module.exports = entity;