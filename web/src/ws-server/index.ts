import { createServer } from 'http';
import { Server } from 'socket.io';
import { configureSocketIO } from '../lib/socket/server';

const httpServer = createServer();
const io = configureSocketIO(httpServer);

const PORT = process.env.WS_PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`🎯 WebSocket Server running on port ${PORT}`);
  console.log(`🔌 Ready for real-time battle connections!`);
});