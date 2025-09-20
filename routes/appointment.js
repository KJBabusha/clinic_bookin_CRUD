// routes/appointments.js
const express = require('express');
const router = express.Router();
const Appointment = require('../models/appointment');

// GET /appointments
router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.getAll();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /appointments/:id
router.get('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.getById(req.params.id);
    if (!appointment) return res.status(404).json({ error: 'Appointment not found' });
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /appointments
router.post('/', async (req, res) => {
  const { patient_id, appointment_date, reason, status } = req.body;
  if (!patient_id || !appointment_date) {
    return res.status(400).json({ error: 'patient_id and appointment_date are required' });
  }
  try {
    const newAppointment = await Appointment.create(patient_id, appointment_date, reason, status);
    res.status(201).json(newAppointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /appointments/:id
router.put('/:id', async (req, res) => {
  const { patient_id, appointment_date, reason, status } = req.body;
  if (!patient_id || !appointment_date) {
    return res.status(400).json({ error: 'patient_id and appointment_date are required' });
  }
  try {
    const updated = await Appointment.update(req.params.id, patient_id, appointment_date, reason, status);
    if (!updated) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ message: 'Appointment updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /appointments/:id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Appointment.delete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ message: 'Appointment deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;