'use client';

import { useState, useEffect } from 'react';

interface Player {
  id: string;
  username: string;
  avatar?: string;
  rating: number;
  isReady: boolean;
}

interface Battle {
  id: string;
  code: string;
  players: Player[];
  maxPlayers: number;
  status: string;
}

export function BattleLobby({ battleId }: { battleId: string }) {
  const [battle, setBattle] = useState<Battle | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    // Fetch battle data
    const fetchBattle = async () => {
      const response = await fetch(`/api/battles/${battleId}`);
      const data = await response.json();
      setBattle(data.battle);
      setPlayers(data.battle.players);
    };

    fetchBattle();
  }, [battleId]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-gray-800 rounded-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Battle #{battle?.code}</h1>
          <div className="text-sm text-gray-400">
            {players.length}/{battle?.maxPlayers} Players
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Array.from({ length: battle?.maxPlayers || 100 }).map((_, index) => (
            <div
              key={index}
              className={`aspect-square rounded-lg flex items-center justify-center ${
                players[index] 
                  ? 'bg-green-600' 
                  : 'bg-gray-700 border-2 border-dashed border-gray-600'
              }`}
            >
              {players[index] ? (
                <div className="text-center text-white">
                  <div className="font-semibold">{players[index].username}</div>
                  <div className="text-xs">Rating: {players[index].rating}</div>
                </div>
              ) : (
                <span className="text-gray-400 text-sm">Empty</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <button className="flex-1 bg-green-600 hover:bg-green-700 py-3 rounded-lg font-semibold">
          Ready Up
        </button>
        <button className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold">
          Leave Battle
        </button>
      </div>
    </div>
  );
}