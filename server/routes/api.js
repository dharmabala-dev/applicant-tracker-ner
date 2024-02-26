const express = require("express");
const api = express.Router();
const pool = require('../config/database');

api.use('/file', require('./file'));
api.use('/search', require('./search'));
api.use('/entity', require('./entity'));

api.get('/', (req, res) => {
    //just to check db connectivity
    pool.query('SELECT * FROM pg_stat_activity where usename = $1', ['Psiddhi'],(err, result) => {
        if (err) {
        console.error('Error executing query', err);
        return;
        }
        res.json('Query Result:' + JSON.stringify(result.rows));
        //pool.end(); // close the connection pool when done
    });
    //res.send('Welcome to the API!'+ output);
});

module.exports = api;