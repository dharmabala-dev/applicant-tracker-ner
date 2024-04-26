require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.SQL_USERNAME,        // replace with your PostgreSQL username
  host: 'localhost',      // replace with your PostgreSQL host
  database: process.env.SQL_DATABASE, // replace with your PostgreSQL database name
  password: process.env.SQL_PASSWORD, // replace with your PostgreSQL password
  port: 5432,             // replace with your PostgreSQL port
});

module.exports = pool;