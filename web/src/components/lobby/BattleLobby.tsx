'use client';

import { useState, useEffect } from 'react';
import { useSocketContext } from '@/contexts/SocketContext';
import { BattleHeader } from './BattleHeader';
import { PlayerList } from './PlayerList';
import { BattleInfo } from './BattleInfo';
import { QuickActions } from './QuickActions';
import { BattleCodeDisplay } from './BattleCodeDisplay';

interface BattleLobbyProps {
  battleCode: string;
}

export default function BattleLobby({ battleCode }: BattleLobbyProps) {
  const [timeLeft, setTimeLeft] = useState(300);
  const [localPlayerName, setLocalPlayerName] = useState('You (Host)');
  const { socket, isConnected, players, joinBattle } = useSocketContext();

  useEffect(() => {
    if (isConnected && socket) {
      // Auto-join the battle as host
      joinBattle(battleCode, localPlayerName, false);
    }
  }, [isConnected, socket, battleCode]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-xl">Connecting to battle server...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <BattleHeader battleCode={battleCode} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <PlayerList players={players} />
          <BattleInfo timeLeft={formatTime(timeLeft)} playerCount={players.length} />
          <QuickActions battleCode={battleCode} />
        </div>

        <BattleCodeDisplay battleCode={battleCode} />
        
        {/* Connection Status */}
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm">
          🔌 {players.length} players connected
        </div>
      </div>
    </div>
  );
}