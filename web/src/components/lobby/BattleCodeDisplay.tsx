interface BattleCodeDisplayProps {
  battleCode: string;
}

export function BattleCodeDisplay({ battleCode }: BattleCodeDisplayProps) {
  return (
    <div className="text-center bg-black bg-opacity-50 rounded-xl p-6 border-2 border-yellow-500/30">
      <p className="text-lg mb-2 text-gray-300">Share this battle code with fellow coders:</p>
      <code className="text-3xl font-mono bg-gray-900 px-6 py-3 rounded border-2 border-yellow-500 block max-w-md mx-auto">
        {battleCode}
      </code>
      <p className="text-sm text-gray-400 mt-3">
        Warriors can join at: <span className="text-yellow-300">http://localhost:3000</span>
      </p>
    </div>
  );
}