// routes/patients.js
const express = require('express');
const router = express.Router();
const Patient = require('../models/patient');

// GET /patients
router.get('/', async (req, res) => {
  try {
    const patients = await Patient.getAll();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /patients/:id
router.get('/:id', async (req, res) => {
  try {
    const patient = await Patient.getById(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Patient not found' });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /patients
router.post('/', async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  try {
    const newPatient = await Patient.create(name, email, phone);
    res.status(201).json(newPatient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /patients/:id
router.put('/:id', async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  try {
    const updated = await Patient.update(req.params.id, name, email, phone);
    if (!updated) return res.status(404).json({ error: 'Patient not found' });
    res.json({ message: 'Patient updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /patients/:id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Patient.delete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Patient not found' });
    res.json({ message: 'Patient deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;