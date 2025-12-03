const db = require('../config/database');

let resolved = false;
let colCreatedAt = 'createdAt';
let colUpdatedAt = 'updatedAt';

async function resolveColumns() {
  if (resolved) return;
  try {
    const [cols] = await db.query('SHOW COLUMNS FROM users');
    const names = cols.map(c => c.Field);
    if (!names.includes('createdAt') && names.includes('created_at')) {
      colCreatedAt = 'created_at';
    }
    if (!names.includes('updatedAt') && names.includes('updated_at')) {
      colUpdatedAt = 'updated_at';
    }
    resolved = true;
  } catch (e) {
    // Fallback silently; assume default camelCase
    resolved = true;
  }
}

class User {
  // Create a new user
  static async create(userData) {
    const { name, email } = userData;
    try {
      const [result] = await db.execute('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
      await resolveColumns();
      const [rows] = await db.query(`SELECT id, name, email, ${colCreatedAt} AS createdAt, ${colUpdatedAt} AS updatedAt FROM users WHERE id = ?`, [result.insertId]);
      const row = rows[0];
      return { id: row.id, name: row.name, email: row.email, createdAt: row.createdAt, updatedAt: row.updatedAt };
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Email already exists');
      }
      throw new Error('Database error: ' + error.message);
    }
  }

  // Find all users
  static async findAll() {
    await resolveColumns();
    const query = `SELECT id, name, email, ${colCreatedAt} AS createdAt, ${colUpdatedAt} AS updatedAt FROM users ORDER BY ${colCreatedAt} DESC`;
    
    try {
      const [rows] = await db.execute(query);
      return rows.map(row => ({ id: row.id, name: row.name, email: row.email, createdAt: row.createdAt, updatedAt: row.updatedAt }));
    } catch (error) {
      throw new Error('Database error: ' + error.message);
    }
  }

  // Find user by ID
  static async findById(id) {
    await resolveColumns();
    const query = `SELECT id, name, email, ${colCreatedAt} AS createdAt, ${colUpdatedAt} AS updatedAt FROM users WHERE id = ?`;
    
    try {
      const [rows] = await db.execute(query, [id]);
      if (rows.length === 0) {
        return null;
      }
      
      const row = rows[0];
      return { id: row.id, name: row.name, email: row.email, createdAt: row.createdAt, updatedAt: row.updatedAt };
    } catch (error) {
      throw new Error('Database error: ' + error.message);
    }
  }

  // Update user
  static async update(id, userData) {
    const { name, email } = userData;
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
    
    const query = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
    const values = [name, email, id];
    
    try {
      const [result] = await db.execute(query, values);
      if (result.affectedRows === 0) {
        return null;
      }
      
      return await this.findById(id);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Email already exists');
      }
      throw new Error('Database error: ' + error.message);
    }
  }

  // Delete user
  static async delete(id) {
    const query = 'DELETE FROM users WHERE id = ?';
    
    try {
      const [result] = await db.execute(query, [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error('Database error: ' + error.message);
    }
  }

  // Find user by email
  static async findByEmail(email) {
    await resolveColumns();
    const query = `SELECT id, name, email, ${colCreatedAt} AS createdAt, ${colUpdatedAt} AS updatedAt FROM users WHERE email = ?`;
    
    try {
      const [rows] = await db.execute(query, [email]);
      if (rows.length === 0) {
        return null;
      }
      
      const row = rows[0];
      return { id: row.id, name: row.name, email: row.email, createdAt: row.createdAt, updatedAt: row.updatedAt };
    } catch (error) {
      throw new Error('Database error: ' + error.message);
    }
  }
}

module.exports = User;
