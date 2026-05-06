require('dotenv').config();

const bcrypt = require('bcryptjs');
const { pool } = require('../src/config/db');

async function seedAdmin() {
  const email = 'admin@example.com';
  const password = 'Admin123!';
  const passwordHash = await bcrypt.hash(password, 10);

  const query = `
    INSERT INTO users (full_name, email, password_hash, role)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (email) DO NOTHING
    RETURNING id, full_name, email, role
  `;

  const values = ['System Admin', email, passwordHash, 'admin'];
  const result = await pool.query(query, values);

  if (result.rows.length > 0) {
    console.log('Admin kullanıcı oluşturuldu:', result.rows[0]);
    console.log('Login bilgileri -> email: admin@example.com | password: Admin123!');
  } else {
    console.log('Admin kullanıcı zaten mevcut.');
    console.log('Login bilgileri -> email: admin@example.com | password: Admin123!');
  }

  await pool.end();
}

seedAdmin().catch(async (error) => {
  console.error('Admin seed sırasında hata oluştu:', error);
  await pool.end();
  process.exit(1);
});
