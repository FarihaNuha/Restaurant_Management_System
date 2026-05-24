import { Server } from 'socket.io';
import env from '../config/env.js';
import { SOCKET_EVENTS } from '../utils/constants.js';

let io = null;

export const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: env.clientUrl,
      credentials: true,
    },
    pingTimeout: 60000,
    pingInterval: 25000,
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error('Authentication required'));
    }
    socket.userId = socket.handshake.auth.userId;
    socket.restaurantId = socket.handshake.auth.restaurantId;
    next();
  });

  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id} (User: ${socket.userId})`);

    if (socket.restaurantId) {
      socket.join(`restaurant:${socket.restaurantId}`);
    }

    socket.on('subscribe:orders', () => {
      socket.join(`orders:${socket.restaurantId}`);
    });

    socket.on('subscribe:kitchen', () => {
      socket.join(`kitchen:${socket.restaurantId}`);
    });

    socket.on('disconnect', (reason) => {
      console.log(`Socket disconnected: ${socket.id} (${reason})`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
};

export const emitToRestaurant = (restaurantId, event, data) => {
  const socket = getIO();
  socket.to(`restaurant:${restaurantId}`).emit(event, data);
};

export const emitToKitchen = (restaurantId, event, data) => {
  const socket = getIO();
  socket.to(`kitchen:${restaurantId}`).emit(event, data);
};

export const emitToOrders = (restaurantId, event, data) => {
  const socket = getIO();
  socket.to(`orders:${restaurantId}`).emit(event, data);
};

export { SOCKET_EVENTS };
