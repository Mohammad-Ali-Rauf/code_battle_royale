import mongoose, { Schema, Document } from 'mongoose';

export interface IElimination {
  playerId: mongoose.Types.ObjectId;
  reason: 'timeout' | 'wrong_answer' | 'inactivity' | 'power_up';
  timestamp: Date;
  round: number;
}

export interface IBattle extends Document {
  code: string; // ROYALE-ABC123
  status: 'waiting' | 'starting' | 'active' | 'completed' | 'cancelled';
  players: mongoose.Types.ObjectId[];
  problem: mongoose.Types.ObjectId;
  startTime: Date;
  endTime?: Date;
  eliminations: IElimination[];
  winner?: mongoose.Types.ObjectId;
  settings: {
    maxPlayers: number;
    duration: number;
    eliminationRate: number;
    powerUpsEnabled: boolean;
  };
}

const BattleSchema: Schema = new Schema({
  code: { type: String, required: true, unique: true },
  status: { 
    type: String, 
    enum: ['waiting', 'starting', 'active', 'completed', 'cancelled'],
    default: 'waiting'
  },
  players: [{ type: Schema.Types.ObjectId, ref: 'Player' }],
  problem: { type: Schema.Types.ObjectId, ref: 'Problem' },
  startTime: { type: Date, required: true },
  endTime: { type: Date },
  eliminations: [{
    playerId: { type: Schema.Types.ObjectId, ref: 'Player' },
    reason: { 
      type: String, 
      enum: ['timeout', 'wrong_answer', 'inactivity', 'power_up'] 
    },
    timestamp: { type: Date, default: Date.now },
    round: { type: Number }
  }],
  winner: { type: Schema.Types.ObjectId, ref: 'Player' },
  settings: {
    maxPlayers: { type: Number, default: 100 },
    duration: { type: Number, default: 45 }, // minutes
    eliminationRate: { type: Number, default: 2 }, // players per minute
    powerUpsEnabled: { type: Boolean, default: false }
  }
}, {
  timestamps: true
});

// Index for faster battle lookups
BattleSchema.index({ code: 1 });
BattleSchema.index({ status: 1, startTime: 1 });

export default mongoose.models.Battle || mongoose.model<IBattle>('Battle', BattleSchema);