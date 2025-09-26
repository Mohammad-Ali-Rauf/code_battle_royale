'use client';

interface QuickActionsProps {
  battleCode: string;
}

export function QuickActions({ battleCode }: QuickActionsProps) {
  const copyBattleCode = async () => {
    try {
      await navigator.clipboard.writeText(battleCode);
      // You could add a toast notification here later
      alert('Battle code copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareBattle = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join my Code Battle Royale!',
          text: `Battle Code: ${battleCode}`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      copyBattleCode();
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-2xl">
      <h2 className="text-2xl font-bold mb-4">🚀 Quick Actions</h2>
      <div className="space-y-3">
        <button 
          onClick={shareBattle}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 py-3 rounded-lg font-semibold transition duration-200 flex items-center justify-center"
        >
          📤 Invite Warriors
        </button>
        <button 
          onClick={copyBattleCode}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 py-3 rounded-lg font-semibold transition duration-200 flex items-center justify-center"
        >
          📋 Copy Battle Code
        </button>
      </div>
    </div>
  );
}