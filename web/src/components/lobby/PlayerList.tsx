interface Player {
  id: string;
  name: string;
  isHost: boolean;
}

interface PlayerListProps {
  players: Player[];
}

export function PlayerList({ players }: PlayerListProps) {
  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-2xl">
      <h2 className="text-2xl font-bold mb-4 flex items-center">
        👥 Players <span className="ml-2 text-sm bg-green-500 px-2 py-1 rounded">
          {players.length}/100
        </span>
      </h2>
      <div className="space-y-3">
        {players.map((player) => (
          <div key={player.id} className="flex items-center justify-between p-3 bg-gray-700 rounded">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${player.isHost ? 'bg-yellow-500' : 'bg-green-500'} animate-pulse`}></div>
              <span>{player.name}</span>
            </div>
            {player.isHost && <span className="text-xs bg-yellow-500 px-2 py-1 rounded">Host</span>}
          </div>
        ))}
        {players.length === 1 && (
          <p className="text-gray-400 text-sm text-center py-4">
            Waiting for warriors to join the battle...
          </p>
        )}
      </div>
    </div>
  );
}