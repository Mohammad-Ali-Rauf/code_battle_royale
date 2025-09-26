'use client';

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export function useSocket() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const WS_URL = process.env.NODE_ENV === 'production' 
      ? 'wss://yourdomain.com' 
      : 'http://localhost:3001'; // Connect to WebSocket server on port 3001

    console.log('🔌 Connecting to WebSocket server:', WS_URL);
    
    const socketInstance = io(WS_URL, {
      transports: ['websocket', 'polling'] // Fallback support
    });

    socketInstance.on('connect', () => {
      console.log('✅ Connected to WebSocket server');
      setIsConnected(true);
      setSocket(socketInstance);
    });

    socketInstance.on('disconnect', () => {
      console.log('❌ Disconnected from WebSocket server');
      setIsConnected(false);
    });

    socketInstance.on('connect_error', (error) => {
      console.error('🔌 Connection error:', error);
    });

    return () => {
      console.log('🔌 Cleaning up socket connection');
      socketInstance.disconnect();
    };
  }, []);

  return { socket, isConnected };
}