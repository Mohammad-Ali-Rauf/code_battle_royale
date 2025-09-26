import { BattleLobby } from '@/components/lobby';

interface BattlePageProps {
  params: {
    code: string;
  };
}

export default function BattlePage({ params }: BattlePageProps) {
  return <BattleLobby battleCode={params.code} />;
}