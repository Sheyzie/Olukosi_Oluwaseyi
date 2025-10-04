/**
 * src/server.js
 *
 * Entrypoint to start the HTTP server.
 * - ensures DB is reachable before listening
 * - supports optional in-process worker (controlled by START_WORKER env var)
 * - graceful shutdown on SIGINT / SIGTERM
 */

const app = require('./app');
const { PORT } = require('./config/settings');
const sequelize = require('./db/db');
const { startWorker } = require('./queue/worker'); // optional in-process consumer


async function start() {
  try {
    // ensure DB reachable before accepting traffic
    await sequelize.authenticate();
    console.log('Database connected');

    const server = app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });

    // Optionally start worker in same process. Prefer running worker in a separate process/container.
    // To enable: START_WORKER=true npm start
    if (process.env.START_WORKER === 'true') {
      console.log('START_WORKER=true -> starting in-process worker (for dev/testing)');
      startWorker().catch(err => {
        console.error('Worker failed to start:', err);
      });
    }

    // graceful shutdown helper
    const gracefulShutdown = (signal) => {
      console.log(`\nReceived ${signal}. Shutting down gracefully...`);
      // stop accepting new connections
      server.close(async (err) => {
        if (err) {
          console.error('Error while closing server:', err);
          process.exit(1);
        }

        try {
          // close DB connection
          await sequelize.close();
          console.log('DB connection closed');
          
          process.exit(0);
        } catch (e) {
          console.error('Error during shutdown:', e);
          process.exit(1);
        }
      });

      // Force exit if shutdown hangs
      setTimeout(() => {
        console.warn('Forcing shutdown after 30s');
        process.exit(1);
      }, 30_000).unref();
    };

    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

// If run directly `node src/server.js`, start the server.
if (require.main === module) {
  start();
}

// Export the start function for programmatic control (tests / scripts)
module.exports = { start };
