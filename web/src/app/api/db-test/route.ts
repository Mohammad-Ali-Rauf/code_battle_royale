import { connectToDatabase } from '@/lib/database/mongodb';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const db = await connectToDatabase();
    const collections = await db.connection.db?.listCollections().toArray();
    
    return NextResponse.json({
      message: '🎉 DATABASE CONNECTION SUCCESSFUL!',
      database: db.connection.db?.databaseName,
      collections: collections?.map(c => c.name),
      timestamp: new Date().toISOString(),
      status: 'READY FOR BATTLE! 🏆'
    });
  } catch (error) {
    return NextResponse.json(
      { 
        error: 'Database connection failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}