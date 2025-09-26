import mongoose, { Schema, Document } from 'mongoose';

export interface IPlayer extends Document {
  username: string;
  email: string;
  password: string;
  rating: number;
  skills: {
    arrays: number;
    dp: number;
    graphs: number;
    strings: number;
    sorting: number;
  };
  battleHistory: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const PlayerSchema: Schema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  rating: { type: Number, default: 1000 },
  skills: {
    arrays: { type: Number, default: 0 },
    dp: { type: Number, default: 0 },
    graphs: { type: Number, default: 0 },
    strings: { type: Number, default: 0 },
    sorting: { type: Number, default: 0 }
  },
  battleHistory: [{ type: Schema.Types.ObjectId, ref: 'Battle' }]
}, {
  timestamps: true
});

export default mongoose.models.Player || mongoose.model<IPlayer>('Player', PlayerSchema);