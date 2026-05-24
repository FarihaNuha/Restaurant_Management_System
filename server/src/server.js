import http from 'http';
import app from './app.js';
import env from './config/env.js';
import connectDB from './config/db.js';
import { initializeSocket } from './services/socket.service.js';

const server = http.createServer(app);

initializeSocket(server);

const start = async () => {
  try {
    await connectDB();
    server.listen(env.port, () => {
      console.log(`Server running on port ${env.port} in ${env.nodeEnv} mode`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

start();

process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err);
  server.close(() => process.exit(1));
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  process.exit(1);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => process.exit(0));
});
