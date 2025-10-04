import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '@/lib/database/mongodb';
import { ObjectId } from 'mongodb';

export async function POST(request: NextRequest) {
  try {
    const client = await clientPromise;
    const db = client.db('code-battle-royale');
    
    const { createdBy, settings } = await request.json();
    
    // Generate unique battle code
    const battleCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    
    const battle = {
      code: battleCode,
      status: 'waiting',
      players: [],
      maxPlayers: 100,
      currentPlayers: 0,
      problemSet: [],
      currentPhase: 'lobby',
      createdBy,
      settings: {
        duration: 45,
        eliminationInterval: 5,
        difficulty: 'mixed',
        language: 'javascript',
        ...settings
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const result = await db.collection('battles').insertOne(battle);
    
    return NextResponse.json({ 
      success: true, 
      battle: { ...battle, id: result.insertedId } 
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create battle' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const client = await clientPromise;
    const db = client.db('code-battle-royale');
    
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');
    
    if (code) {
      const battle = await db.collection('battles').findOne({ code });
      return NextResponse.json({ success: true, battle });
    }
    
    const battles = await db.collection('battles')
      .find({ status: 'waiting' })
      .limit(10)
      .toArray();
    
    return NextResponse.json({ success: true, battles });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch battles' },
      { status: 500 }
    );
  }
}