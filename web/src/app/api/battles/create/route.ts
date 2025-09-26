import { connectToDatabase } from '@/lib/database/mongodb';
import { Battle } from '@/lib/database/models';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    await connectToDatabase();
    
    // Generate a cool battle code like "ROYALE-ABC123"
    const battleCode = `ROYALE-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    const battle = new Battle({
      code: battleCode,
      status: 'waiting',
      players: [],
      startTime: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes from now
      settings: {
        maxPlayers: 100,
        duration: 45,
        eliminationRate: 2,
        powerUpsEnabled: false
      }
    });

    await battle.save();

    return NextResponse.json({
      success: true,
      battle: {
        code: battle.code,
        status: battle.status,
        startTime: battle.startTime,
        joinUrl: `http://localhost:3000/battles/${battle.code}`
      },
      message: `🎮 Battle ${battleCode} created! Ready for players!`
    });
  } catch (error) {
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to create battle',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}