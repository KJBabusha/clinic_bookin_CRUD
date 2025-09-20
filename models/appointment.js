// models/Appointment.js
const pool = require('../db');

class Appointment {
  static async getAll() {
    const [rows] = await pool.query(`
      SELECT a.*, p.name as patient_name 
      FROM appointments a 
      JOIN patients p ON a.patient_id = p.id
    `);
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.query(`
      SELECT a.*, p.name as patient_name 
      FROM appointments a 
      JOIN patients p ON a.patient_id = p.id 
      WHERE a.id = ?
    `, [id]);
    return rows[0] || null;
  }

  static async create(patient_id, appointment_date, reason, status = 'scheduled') {
    const [result] = await pool.query(
      `INSERT INTO appointments (patient_id, appointment_date, reason, status) 
       VALUES (?, ?, ?, ?)`,
      [patient_id, appointment_date, reason, status]
    );
    return {
      id: result.insertId,
      patient_id,
      appointment_date,
      reason,
      status
    };
  }

  static async update(id, patient_id, appointment_date, reason, status) {
    const [result] = await pool.query(
      `UPDATE appointments 
       SET patient_id = ?, appointment_date = ?, reason = ?, status = ? 
       WHERE id = ?`,
      [patient_id, appointment_date, reason, status, id]
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await pool.query('DELETE FROM appointments WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Appointment;