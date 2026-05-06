const { pool } = require('../config/db');

async function findByEmail(email) {
  const query = `
    SELECT id, full_name, email, password_hash, role, created_at, updated_at
    FROM users
    WHERE email = $1
  `;
  const result = await pool.query(query, [email]);
  return result.rows[0] || null;
}

async function findById(id) {
  const query = `
    SELECT id, full_name, email, role, created_at, updated_at
    FROM users
    WHERE id = $1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
}

async function create(user) {
  const query = `
    INSERT INTO users (full_name, email, password_hash, role)
    VALUES ($1, $2, $3, $4)
    RETURNING id, full_name, email, role, created_at, updated_at
  `;

  const values = [user.fullName, user.email, user.passwordHash, user.role];
  const result = await pool.query(query, values);
  return result.rows[0];
}

module.exports = {
  findByEmail,
  findById,
  create
};
