interface BattleHeaderProps {
  battleCode: string;
}

export function BattleHeader({ battleCode }: BattleHeaderProps) {
  return (
    <div className="text-center mb-8">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
        🏆 BATTLE ROYALE LOBBY
      </h1>
      <p className="text-xl text-gray-300 mt-2">Battle Code: {battleCode}</p>
    </div>
  );
}