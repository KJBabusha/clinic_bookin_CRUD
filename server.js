// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const patientsRouter = require('./routes/patient');
const appointmentsRouter = require('./routes/appointment');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use('/patients', patientsRouter);
app.use('/appointments', appointmentsRouter);

app.get('/', (req, res) => {
  res.json({
    message: '🏥 Welcome to Clinic Booking System API (MySQL Edition)',
    endpoints: {
      patients: 'GET, POST, PUT, DELETE /patients',
      appointments: 'GET, POST, PUT, DELETE /appointments'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});