'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

export default function BattlePage() {
  const params = useParams();
  const battleId = params.id as string;
  const [battle, setBattle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch battle data
    const fetchBattle = async () => {
      try {
        const response = await fetch(`/api/battles/${battleId}`);
        const data = await response.json();
        setBattle(data.battle);
      } catch (error) {
        console.error('Failed to fetch battle:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBattle();
  }, [battleId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading Battle...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="border-b border-gray-700 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Code Battle Royale</h1>
          <div className="flex items-center space-x-4">
            <span>Players: 1/100</span>
            <span>Status: Waiting</span>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Problem Section */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Problem Statement</h2>
            <div className="prose prose-invert">
              <p>Battle will begin soon. Prepare your coding skills!</p>
            </div>
          </div>
          
          {/* Code Editor Section */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Code Editor</h2>
            <div className="h-96 bg-gray-900 rounded border border-gray-700 flex items-center justify-center">
              <p className="text-gray-400">Monaco Editor will be integrated here</p>
            </div>
          </div>
        </div>
        
        {/* Players Grid */}
        <div className="mt-6">
          <h3 className="text-lg font-bold mb-4">Players</h3>
          <div className="grid grid-cols-10 gap-2">
            {Array.from({ length: 100 }).map((_, i) => (
              <div 
                key={i}
                className="aspect-square bg-gray-700 rounded flex items-center justify-center text-sm"
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}