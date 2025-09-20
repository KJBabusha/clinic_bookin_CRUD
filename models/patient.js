// models/Patient.js
const pool = require('../db');

class Patient {
  static async getAll() {
    const [rows] = await pool.query('SELECT * FROM patients');
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.query('SELECT * FROM patients WHERE id = ?', [id]);
    return rows[0] || null;
  }

  static async create(name, email, phone) {
    const [result] = await pool.query(
      'INSERT INTO patients (name, email, phone) VALUES (?, ?, ?)',
      [name, email, phone]
    );
    return { id: result.insertId, name, email, phone };
  }

  static async update(id, name, email, phone) {
    const [result] = await pool.query(
      'UPDATE patients SET name = ?, email = ?, phone = ? WHERE id = ?',
      [name, email, phone, id]
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await pool.query('DELETE FROM patients WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Patient;