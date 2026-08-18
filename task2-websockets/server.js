const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true
  }
});
app.use(cors());
app.use(express.json());
mongoose.connect('mongodb://localhost:27017/codveda_chat')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Error:', err));
const messageSchema = new mongoose.Schema({
  username: String,
  message: String,
  timestamp: { type: Date, default: Date.now }
});
const Message = mongoose.model('Message', messageSchema);
io.on('connection', (socket) => {
  console.log(`🟢 User connected: ${socket.id}`);
  Message.find().sort({ timestamp: 1 }).limit(50)
    .then(messages => {
      socket.emit('previousMessages', messages);
    });
  socket.on('sendMessage', async (data) => {
    const { username, message } = data;
    const newMessage = new Message({ username, message });
    await newMessage.save();
    io.emit('newMessage', newMessage);
  });
  socket.on('typing', (username) => {
    socket.broadcast.emit('userTyping', username);
  });
  socket.on('stopTyping', (username) => {
    socket.broadcast.emit('userStoppedTyping', username);
  });
  socket.on('disconnect', () => {
    console.log(`🔴 User disconnected: ${socket.id}`);
    io.emit('userDisconnected', socket.id);
  });
});
const PORT = process.env.PORT || 5003;
server.listen(PORT, () => {
  console.log(`🚀 WebSocket Server running on http://localhost:${PORT}`);
});
