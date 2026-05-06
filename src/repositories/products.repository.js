const { pool } = require('../config/db');

async function findAll() {
  const query = 'SELECT id, name, price, stock, created_at, updated_at FROM products ORDER BY id ASC';
  const result = await pool.query(query);
  return result.rows;
}

async function findById(id) {
  const query = 'SELECT id, name, price, stock, created_at, updated_at FROM products WHERE id = $1';
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
}

async function create(product) {
  const query = `
    INSERT INTO products (name, price, stock)
    VALUES ($1, $2, $3)
    RETURNING id, name, price, stock, created_at, updated_at
  `;

  const values = [product.name, product.price, product.stock];
  const result = await pool.query(query, values);
  return result.rows[0];
}

async function update(id, product) {
  const query = `
    UPDATE products
    SET
      name = $1,
      price = $2,
      stock = $3,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $4
    RETURNING id, name, price, stock, created_at, updated_at
  `;

  const values = [product.name, product.price, product.stock, id];
  const result = await pool.query(query, values);
  return result.rows[0] || null;
}

async function remove(id) {
  const query = 'DELETE FROM products WHERE id = $1 RETURNING id, name, price, stock, created_at, updated_at';
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};
