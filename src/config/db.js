require('dotenv').config();

const { Pool } = require('pg');

const useSsl = process.env.DB_SSL === 'true';

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: useSsl ? { rejectUnauthorized: false } : false
});

async function testDatabaseConnection() {
  const client = await pool.connect();

  try {
    await client.query('SELECT NOW()');
    console.log('PostgreSQL bağlantısı başarılı.');
  } finally {
    client.release();
  }
}

module.exports = {
  pool,
  testDatabaseConnection
};
