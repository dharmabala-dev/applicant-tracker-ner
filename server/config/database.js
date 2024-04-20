const { Pool } = require('pg');

const pool = new Pool({

    user: 'Psiddhi',        // replace with your PostgreSQL username
    host: 'localhost',      // replace with your PostgreSQL host
    database: 'PsiddhiNina', // replace with your PostgreSQL database name
    password: 'Psiddhi@123', // replace with your PostgreSQL password
    port: 5432,             // replace with your PostgreSQL port
});

module.exports = pool;