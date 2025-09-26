export interface Player {
  id: string;
  username: string;
  avatar?: string;
  rating: number;
  skills: {
    [skill: string]: number; // arrays: 85, dp: 70, etc.
  };
  battleHistory: string[];
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  constraints: string[];
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  testCases: TestCase[];
  starterCode: {
    [language: string]: string;
  };
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden: boolean;
}

export interface Battle {
  id: string;
  code: string; // Unique battle code like "ROYALE-ABC123"
  status: 'waiting' | 'starting' | 'active' | 'completed' | 'cancelled';
  players: Player[];
  problem: Problem;
  startTime: Date;
  endTime?: Date;
  eliminations: Elimination[];
  winner?: string;
  settings: BattleSettings;
}

export interface Elimination {
  playerId: string;
  reason: 'timeout' | 'wrong_answer' | 'inactivity' | 'power_up';
  timestamp: Date;
  round: number;
}

export interface BattleSettings {
  maxPlayers: number;
  duration: number; // minutes
  eliminationRate: number; // players eliminated per minute
  powerUpsEnabled: boolean;
}