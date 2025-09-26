import { Server } from 'socket.io';

// Store active battles in memory (we'll move to Redis later)
const activeBattles = new Map<string, Map<string, any>>(); // Store player data

export function configureSocketIO(server: any) {
  const io = new Server(server, {
    cors: {
      origin: process.env.NODE_ENV === 'production' 
        ? ['https://yourdomain.com'] 
        : ['http://localhost:3000'], // Next.js frontend runs on 3000
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  io.on('connection', (socket) => {
    console.log('🔌 Player connected:', socket.id);

    // Join a battle room
    socket.on('join-battle', async (battleCode: string, playerData: { name: string; isAnonymous?: boolean }) => {
      try {
        // Join the battle room
        socket.join(battleCode);
        
        // Store player data in active battles
        if (!activeBattles.has(battleCode)) {
          activeBattles.set(battleCode, new Map());
        }
        
        const battlePlayers = activeBattles.get(battleCode)!;
        const playerName = playerData.isAnonymous ? generateMysteryName() : playerData.name;
        
        battlePlayers.set(socket.id, {
          id: socket.id,
          name: playerName,
          isAnonymous: playerData.isAnonymous,
          joinedAt: new Date().toISOString()
        });

        // Notify everyone in the battle about new player
        socket.to(battleCode).emit('player-joined', battlePlayers.get(socket.id));

        // Send current players to the new player
        socket.emit('battle-state', {
          players: Array.from(battlePlayers.values()),
          battleCode,
          status: 'waiting',
          playerCount: battlePlayers.size
        });

        console.log(`🎯 ${playerName} joined battle ${battleCode} (Total: ${battlePlayers.size})`);
        
      } catch (error) {
        console.error('Join battle error:', error);
        socket.emit('error', { message: 'Failed to join battle' });
      }
    });

    // Handle player readiness
    socket.on('player-ready', (battleCode: string) => {
      const battle = activeBattles.get(battleCode);
      if (battle && battle.has(socket.id)) {
        battle.get(socket.id).isReady = true;
        socket.to(battleCode).emit('player-ready', socket.id);
      }
    });

    // Handle chat messages
    socket.on('battle-chat', (battleCode: string, message: string) => {
      const battle = activeBattles.get(battleCode);
      if (battle && battle.has(socket.id)) {
        const player = battle.get(socket.id);
        socket.to(battleCode).emit('battle-chat', {
          playerId: socket.id,
          playerName: player.name,
          message,
          timestamp: new Date().toISOString()
        });
      }
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('🔌 Player disconnected:', socket.id);
      
      // Remove from all battles
      for (const [battleCode, players] of activeBattles.entries()) {
        if (players.has(socket.id)) {
          const playerName = players.get(socket.id).name;
          players.delete(socket.id);
          socket.to(battleCode).emit('player-left', socket.id);
          
          console.log(`🚪 ${playerName} left battle ${battleCode} (Remaining: ${players.size})`);
          
          // Clean up empty battles
          if (players.size === 0) {
            activeBattles.delete(battleCode);
            console.log(`🏁 Battle ${battleCode} ended - no players left`);
          }
        }
      }
    });
  });

  return io;
}

function generateMysteryName(): string {
  const adjectives = ['Shadow', 'Phantom', 'Ghost', 'Stealth', 'Mystery', 'Dark', 'Silent', 'Hidden'];
  const nouns = ['Coder', 'Byte', 'Script', 'Bug', 'Pointer', 'Algorithm', 'Function', 'Lambda'];
  
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const id = Math.random().toString(36).substring(2, 6);
  
  return `${adj}_${noun}_${id}`;
}