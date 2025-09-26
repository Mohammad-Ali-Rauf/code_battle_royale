interface BattleInfoProps {
  timeLeft: string;
}

export function BattleInfo({ timeLeft }: BattleInfoProps) {
  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-2xl">
      <h2 className="text-2xl font-bold mb-4">⚔️ Battle Info</h2>
      <div className="space-y-4">
        <InfoItem label="Status" value="Waiting" valueColor="text-yellow-400" />
        <InfoItem label="Starts in" value={timeLeft} valueColor="text-red-400 font-mono" />
        <InfoItem label="Difficulty" value="Random" valueColor="text-green-400" />
        <InfoItem label="Mode" value="Battle Royale" valueColor="text-blue-400" />
      </div>
    </div>
  );
}

function InfoItem({ label, value, valueColor }: { label: string; value: string; valueColor: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-400">{label}:</span>
      <span className={`font-semibold ${valueColor}`}>{value}</span>
    </div>
  );
}