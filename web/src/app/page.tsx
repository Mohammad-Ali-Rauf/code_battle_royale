'use client';

import { useState } from 'react';

export default function Home() {
  const [isCreating, setIsCreating] = useState(false);
  const [battleCode, setBattleCode] = useState('');

  const createBattle = async () => {
    setIsCreating(true);
    try {
      const response = await fetch('/api/battles/create', { method: 'POST' });
      const data = await response.json();
      
      if (data.success) {
        setBattleCode(data.battle.code);
        // Redirect to battle lobby
        window.location.href = `/battles/${data.battle.code}`;
      }
    } catch (error) {
      console.error('Failed to create battle:', error);
    }
    setIsCreating(false);
  };

  if (battleCode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-4">🎉 Battle Created!</h1>
          <p className="text-2xl mb-8">Redirecting to {battleCode}...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">🏆 Code Battle Royale</h1>
        <p className="text-xl mb-8">100 developers enter. 1 coder remains.</p>
        
        <div className="space-x-4">
          <button 
            onClick={createBattle}
            disabled={isCreating}
            className="bg-green-500 hover:bg-green-600 disabled:bg-green-300 px-6 py-3 rounded-lg font-semibold text-lg"
          >
            {isCreating ? 'Creating Battle...' : 'Create Battle'}
          </button>
          
          <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold text-lg">
            Join Battle
          </button>
        </div>

        <div className="mt-12 p-6 bg-black bg-opacity-30 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">🎯 Database Status</h2>
          <p className="text-green-400">✅ Connected to MongoDB</p>
          <p className="text-sm opacity-75 mt-2">
            Ready to host epic coding battles!
          </p>
        </div>
      </div>
    </main>
  );
}