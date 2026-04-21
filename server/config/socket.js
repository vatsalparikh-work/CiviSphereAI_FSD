const { Server } = require('socket.io');

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log(`🔌 User connected: ${socket.id}`);

    socket.on('join_room', (room) => {
      socket.join(room);
      console.log(`👤 ${socket.id} joined room: ${room}`);
    });

    socket.on('leave_room', (room) => {
      socket.leave(room);
    });

    socket.on('emergency_alert', (data) => {
      io.emit('emergency_broadcast', data);
    });

    socket.on('resource_update', (data) => {
      io.to(data.area).emit('resource_changed', data);
    });

    socket.on('new_donation', (data) => {
      io.emit('donation_notification', data);
    });

    socket.on('volunteer_dispatch', (data) => {
      io.to(data.volunteerId).emit('dispatch_request', data);
    });

    socket.on('chat_message', (data) => {
      io.to(data.room).emit('chat_response', data);
    });

    socket.on('disconnect', () => {
      console.log(`🔌 User disconnected: ${socket.id}`);
    });
  });

  return io;
};

const getIO = () => {
  if (!io) throw new Error('Socket.io not initialized');
  return io;
};

module.exports = { initSocket, getIO };
