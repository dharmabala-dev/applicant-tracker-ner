const express = require("express");
const api = express.Router();
const pool = require('../config/database');

api.use('/file', require('./file'));
api.use('/search', require('./search'));

api.get('/', (req, res) => {
    //just to check db connectivity
    pool.query('SELECT * FROM "Skill"',(err, result) => {
        if (err) {
        console.error('Error executing query', err);
        return;
        }
        console.log(result.rows.map(skill=>skill.name));
        res.json('Query Result:' + JSON.stringify(result.rows));
    });
});

module.exports = api;