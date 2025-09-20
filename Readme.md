# Clinic Booking System

A simple RESTful API for managing patients and appointments in a clinic, built with Node.js, Express, and MySQL.

## Features

- Manage patients: create, read, update, delete
- Manage appointments: create, read, update, delete
- MySQL database integration
- CORS enabled for cross-origin requests

## ✅ Prerequisites
Node.js (v16+ recommended)
npm (comes with Node.js)
MySQL Server (v5.7 or v8.0+)
Postman or Thunder Client (VS Code extension) — for testing API

## Project Structure

```
.
├── db.js
├── models/
│   ├── appointment.js
│   └── patient.js
├── routes/
│   ├── appointment.js
│   └── patient.js
├── server.js
├── package.json
└── .gitignore
```

## Setup

1. **Clone the repository**
2. **Install dependencies**
   ```sh
   npm install
   ```
3. **Configure MySQL**
   - Create a database named `clinic_booking`
   - Add tables:
     ```sql
     CREATE TABLE patients (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       email VARCHAR(255) NOT NULL,
       phone VARCHAR(50)
     );

     CREATE TABLE appointments (
       id INT AUTO_INCREMENT PRIMARY KEY,
       patient_id INT NOT NULL,
       appointment_date DATETIME NOT NULL,
       reason VARCHAR(255),
       status VARCHAR(50) DEFAULT 'scheduled',
       FOREIGN KEY (patient_id) REFERENCES patients(id)
     );
     ```
   - Update MySQL credentials in [`db.js`](db.js) if needed

4. **Start the server**
   ```sh
   node server.js
   ```

## API Endpoints

All endpoints return JSON. Base URL: http://localhost:3000



### 👥 Patients

- `GET /patients` - List all patients
- `GET /patients/:id` - Get patient by ID
- `POST /patients` - Create a new patient
- `PUT /patients/:id` - Update patient
- `DELETE /patients/:id` - Delete patient

## 🧪 Example: Create Patient (POST)
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890"
}

### 📅 Appointments

- `GET /appointments` - List all appointments
- `GET /appointments/:id` - Get appointment by ID
- `POST /appointments` - Create a new appointment
- `PUT /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Delete appointment


## 🧪 Example: Create Appointment (POST)

{
  "patient_id": 1,
  "appointment_date": "2025-06-25T14:00:00",
  "reason": "Annual Physical",
  "status": "scheduled"
json
}
## Example Request

## 🧪 How to Test with Postman or Thunder Client (VS Code)
You can test all CRUD operations using Postman Desktop.

## ➤ Step-by-Step Testing Guide:
-Start your server → node server.js
-Open Postman 
-Create requests as shown below:
## ✅ Test: Create a Patient
Method: POST
URL: http://localhost:3000/patients
Body (raw JSON):
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "phone": "+1122334455"
}

## ✅ Test: Create an Appointment
📌 First, note the id of the patient you created above (e.g., 1).
Method: POST
URL: http://localhost:3000/appointments
Body (raw JSON):
{
  "patient_id": 1,
  "appointment_date": "2025-07-01T09:30:00",
  "reason": "Flu Shot",
  "status": "scheduled"
}

## 🐞 Common Errors & Fixes
## ECONNREFUSED
MySQL not running or wrong host/port.
Start MySQL server, check
db.js
config
## ER_ACCESS_DENIED
Wrong username/password
Update credentials in
db.js
## ER_BAD_DB_ERROR
Database doesn’t exist
Run the SQL
CREATE DATABASE
and
CREATE TABLE
commands
## 500 Internal Server Error
on POST
Duplicate email (UNIQUE constraint)
Use a different email address
## 404 Not Found
Invalid ID
Make sure you’re using an existing patient/appointment ID

## License

ISC