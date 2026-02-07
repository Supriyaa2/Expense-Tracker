const express = require('express');
const cors = require('cors');
const { db } = require('./db/db');
const { readdirSync } = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT;

// Middlewares
app.use(express.json());
app.use(cors());

// Auto-load all routes
readdirSync('./routes').map((route) =>
  app.use('/api/v1/', require('./routes/' + route))
);

// AUTO-DEDUCTION JOB ↓↓↓
const { processRecurring } = require("./utils/autoDeduction");

setInterval(() => {
  processRecurring();
}, 60000); // runs every 1 minute

// Start Server
const startServer = () => {
  db();
  app.listen(PORT, () => {
    console.log('Server is running on port:', PORT);
  });
};

startServer();
