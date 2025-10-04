export interface Player {
  id: string;
  username: string;
  avatar?: string;
  rating: number;
  isReady: boolean;
  isEliminated: boolean;
  lastSubmissionTime?: Date;
}

export interface Battle {
  id: string;
  code: string;
  status: 'waiting' | 'starting' | 'active' | 'finished';
  players: Player[];
  maxPlayers: number;
  currentPlayers: number;
  problemSet: Problem[];
  currentPhase: 'lobby' | 'coding' | 'elimination' | 'complete';
  startTime?: Date;
  endTime?: Date;
  createdBy: string;
  settings: BattleSettings;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  starterCode: string;
  testCases: TestCase[];
  functionName: string;
}

export interface TestCase {
  input: any[];
  expected: any;
  isHidden: boolean;
}

export interface BattleSettings {
  duration: number;
  eliminationInterval: number;
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed';
  language: string;
}