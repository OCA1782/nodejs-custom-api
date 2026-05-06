/* eslint-disable camelcase */
exports.up = (pgm) => {
  pgm.createTable('users', {
    id: 'id',
    full_name: { type: 'varchar(150)', notNull: true },
    email: { type: 'varchar(150)', notNull: true, unique: true },
    password_hash: { type: 'varchar(255)', notNull: true },
    role: { type: 'varchar(50)', notNull: true, default: 'user' },
    created_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('current_timestamp')
    },
    updated_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('current_timestamp')
    }
  });

  pgm.createTable('products', {
    id: 'id',
    name: { type: 'varchar(150)', notNull: true },
    price: { type: 'numeric(12,2)', notNull: true, default: 0 },
    stock: { type: 'integer', notNull: true, default: 0 },
    created_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('current_timestamp')
    },
    updated_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('current_timestamp')
    }
  });

  pgm.createIndex('products', 'name');

  pgm.sql(`
    INSERT INTO products (name, price, stock)
    VALUES
      ('Laptop', 45000, 10),
      ('Mouse', 750, 50),
      ('Keyboard', 1500, 25);
  `);
};

exports.down = (pgm) => {
  pgm.dropTable('products');
  pgm.dropTable('users');
};
