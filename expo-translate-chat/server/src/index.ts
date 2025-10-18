import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import chatSocket from './sockets/chat';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
  res.send('Welcome to the Translation Chat Server');
});

// Initialize Socket.IO
chatSocket(io);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});