const mysql = require('mysql2/promise');
require('dotenv').config();

const DB_NAME = process.env.DB_NAME || 'user_service';
const AUTO_MIGRATE = (process.env.DB_AUTO_MIGRATE || 'false').toLowerCase() === 'true';
const SEED_DATA = (process.env.DB_SEED || 'false').toLowerCase() === 'true';

const baseConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || ''
};

const dbConfig = {
  ...baseConfig,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

async function ensureDatabase() {
  let connection;
  try {
    // Connect without specifying database to ensure creation
    connection = await mysql.createConnection(baseConfig);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await connection.query(`USE \`${DB_NAME}\``);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    if (SEED_DATA) {
      const [rows] = await connection.query('SELECT COUNT(*) as cnt FROM users');
      if (rows[0].cnt === 0) {
        await connection.query(
          'INSERT INTO users (name, email) VALUES (?, ?), (?, ?), (?, ?)',
          [
            'Jean Dupont','jean.dupont@example.com',
            'Marie Martin','marie.martin@example.com',
            'Lucas Moreau','lucas.moreau@example.com'
          ]
        );
      }
    }
    // Index creation handled by schema or optional migrations
  } catch (error) {
    console.error('❌ Failed to ensure database:', error.message);
    throw error;
  } finally {
    if (connection) await connection.end();
  }
}

let pool;

async function getPool() {
  if (!pool) {
    if (AUTO_MIGRATE) {
      await ensureDatabase();
    }
    pool = mysql.createPool(dbConfig);
    try {
      const conn = await pool.getConnection();
      console.log('✅ MySQL connection established');
      conn.release();
    } catch (error) {
      console.error('❌ MySQL connection failed:', error.message);
    }
  }
  return pool;
}

module.exports = {
  execute: async (sql, params) => {
    const p = await getPool();
    return p.execute(sql, params);
  },
  query: async (sql, params) => {
    const p = await getPool();
    return p.query(sql, params);
  }
};
