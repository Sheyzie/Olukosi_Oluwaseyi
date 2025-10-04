/**
 * src/app.js
 *
 * Express application instance (exported for tests).
 * - mounts routes
 * - applies response wrapper + error handler
 * - exposes /health and /queue-health endpoints
 */


const express = require('express');
const responseWrapper = require('./middlewares/responseWrapper');
const errorHandler = require('./middlewares/errorHandler');
const deptRoutes = require('./routes/departmentRoute');
const empRoutes = require('./routes/employeeRoute');
const leaveRoutes = require('./routes/leaveRoute');
const sequelize = require('./db/db'); 
const producer = require('./queue/producer'); 


const app = express();

// Basic middlewares
app.use(express.json({ limit: '10kb' }));
app.use(responseWrapper);

// Application routes
app.use('/departments', deptRoutes);
app.use('/employees', empRoutes);
app.use('/leave-requests', leaveRoutes);

// Health endpoint - checks DB and queue connectivity
app.get('/health', async (req, res) => {
  let db = 'down';
  let queue = 'unknown';

  // Check DB
  try {
    await sequelize.authenticate();
    db = 'ok';
  } catch (err) {
    db = 'down';
  }

  // Check RabbitMQ by trying to init the producer (will reuse connection if already created)
  try {
    await producer.init();
    queue = 'ok';
  } catch (err) {
    console.error(err)
    queue = 'down';
  }

  return res.success({
    uptime: process.uptime(),
    db,
    queue
  }, 200);
});

// Lightweight queue-only health endpoint
app.get('/queue-health', async (req, res) => {
  try {
    await producer.init();
    return res.success({ queue: 'ok' });
  } catch (err) {
    return res.fail({ message: 'queue unavailable' }, 503);
  }
});

// 404 handler
app.use((req, res) => {
  return res.fail({ message: 'Not found' }, 404);
});

// Error handler 
app.use(errorHandler);

module.exports = app;