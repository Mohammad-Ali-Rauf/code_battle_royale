import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Battle API routes
app.post('/api/battles', (req, res) => {
  const { createdBy, settings } = req.body;
  const battleCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  res.json({
    success: true,
    battle: {
      id: battleCode,
      code: battleCode,
      status: 'waiting',
      createdBy,
      settings,
      players: [],
      maxPlayers: 100,
      currentPlayers: 0
    }
  });
});

// Socket.io for real-time features
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-battle', (data) => {
    const { battleId, player } = data;
    socket.join(battleId);
    socket.to(battleId).emit('player-joined', player);
  });

  socket.on('code-update', (data) => {
    const { battleId, playerId, code } = data;
    socket.to(battleId).emit('code-updated', { playerId, code });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 API Server running on port ${PORT}`);
});