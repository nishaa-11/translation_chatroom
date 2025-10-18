import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { setRoutes } from './routes/api';
import { createChatController } from './controllers/chatController';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set up routes
setRoutes(app, createChatController(io));

// Socket connection handling
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });

    // Additional socket event handlers can be added here
});

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});