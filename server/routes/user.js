const express = require('express');
const handler = require('../handlers/user');
const user = express.Router();

user.get('/', (req, res) => {
    res.send('User Service');
  });

user.post('/login', handler.login)

user.post('/view/:profile_id', handler.view)

user.get('/viewhistory', handler.viewhistory)

module.exports = user;