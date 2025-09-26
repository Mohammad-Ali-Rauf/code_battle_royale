'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Socket } from 'socket.io-client';
import { useSocket } from '@/hooks/useSocket';

interface BattlePlayer {
  id: string;
  name: string;
  isAnonymous?: boolean;
  isReady?: boolean;
}

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  currentBattle: string | null;
  players: BattlePlayer[];
  joinBattle: (battleCode: string, playerName: string, isAnonymous?: boolean) => void;
  sendChat: (message: string) => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const { socket, isConnected } = useSocket();
  const [currentBattle, setCurrentBattle] = useState<string | null>(null);
  const [players, setPlayers] = useState<BattlePlayer[]>([]);

  const joinBattle = (battleCode: string, playerName: string, isAnonymous = false) => {
    if (!socket) return;
    
    socket.emit('join-battle', battleCode, { name: playerName, isAnonymous });
    setCurrentBattle(battleCode);
  };

  const sendChat = (message: string) => {
    if (!socket || !currentBattle) return;
    socket.emit('battle-chat', currentBattle, message);
  };

  useEffect(() => {
    if (!socket) return;

    socket.on('player-joined', (player: BattlePlayer) => {
      setPlayers(prev => [...prev.filter(p => p.id !== player.id), player]);
    });

    socket.on('player-left', (playerId: string) => {
      setPlayers(prev => prev.filter(p => p.id !== playerId));
    });

    socket.on('battle-state', (state: any) => {
      setPlayers(state.players || []);
    });

    return () => {
      socket.off('player-joined');
      socket.off('player-left');
      socket.off('battle-state');
    };
  }, [socket]);

  return (
    <SocketContext.Provider value={{
      socket,
      isConnected,
      currentBattle,
      players,
      joinBattle,
      sendChat
    }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocketContext() {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocketContext must be used within a SocketProvider');
  }
  return context;
}