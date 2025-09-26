# Code Battle Royale 🏆

> **100 developers enter. 1 coder remains. The ultimate programming showdown.**

A real-time competitive programming battle royale where developers compete head-to-head to solve algorithmic challenges. Last coder standing wins!

![Battle Royale](https://img.shields.io/badge/Status-Development%20Alpha-orange)
![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green)

## 🎮 What is Code Battle Royale?

Imagine combining:
- **Battle Royale gameplay** (100 players, last one standing)
- **Competitive programming** (LeetCode-style challenges)  
- **Real-time coding** (live code execution and testing)
- **Gaming elements** (power-ups, eliminations, rankings)

**Each battle:**
1. **Lobby Phase** - 100 players gather
2. **Problem Reveal** - Unique challenge for all players
3. **Coding Phase** - Real-time problem solving
4. **Elimination Waves** - Regular player drops based on performance
5. **Final Showdown** - Last 10 players battle for victory

## 🏗️ Architecture Overview

```
code_battle_royale/
└── web/                          # Next.js 15 full-stack application
    ├── src/
    │   ├── app/                  # App Router (API + Pages)
    │   │   ├── api/              # REST API endpoints
    │   │   │   ├── auth/         # Authentication routes
    │   │   │   ├── battles/      # Battle management
    │   │   │   └── problems/     # Problem distribution
    │   │   └── battles/          # Battle pages
    │   ├── components/           # React components
    │   │   ├── battle/           # Battle UI components
    │   │   ├── editor/           # Code editor components
    │   │   └── lobby/            # Lobby and matchmaking
    │   ├── lib/                  # Server-side libraries
    │   │   ├── database/         # MongoDB models & connection
    │   │   ├── docker/           # Code execution engine
    │   │   └── socket/           # Real-time WebSocket management
    │   └── types/                # TypeScript definitions
    ├── docker-compose.yml        # Development environment
    └── Dockerfile               # Production containerization
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js LTS
- Git

### Development Setup
```bash
# Clone the repository
git clone https://github.com/your-username/code-battle-royale.git
cd code-battle-royale/web

# Start development environment
docker-compose up --build

# Access the application
open http://localhost:3000
```

### Manual Development (without Docker)
```bash
cd web

# Install dependencies
yarn install

# Start MongoDB and Redis (requires installed services)
mongod
redis-server

# Start development server
yarn dev
```

## 🎯 Core Features

### ✅ Implemented
- [ ] Project structure and foundation
- [ ] Docker development environment
- [ ] TypeScript configuration
- [ ] Basic Next.js 15 setup

### 🚧 In Progress
- [ ] Database models and connection
- [ ] Authentication system
- [ ] Real-time WebSocket infrastructure

### 📋 Planned (MVP)
- [ ] **Battle Lobby System** - Join/create battles with unique codes
- [ ] **Real-time Code Editor** - Monaco-based editor with syntax highlighting
- [ ] **Problem Distribution** - Smart problem selection based on battle phase
- [ ] **Code Execution Engine** - Safe Docker-based code execution
- [ ] **Elimination System** - Time-based and performance-based eliminations
- [ ] **Player Profiles** - ELO ratings, battle history, skill tracking

### 🎮 Future Features
- [ ] **Power-up System** - Temporary advantages during battles
- [ ] **Spectator Mode** - Watch live battles with commentary
- [ ] **Tournament System** - Brackets and championships
- [ ] **Team Battles** - Squad-based coding competitions
- [ ] **Mobile App** - React Native client

## 🔧 Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Monaco Editor** - VS Code's editing component
- **Socket.io Client** - Real-time communication

### Backend
- **Next.js API Routes** - Full-stack capabilities
- **MongoDB** - Document database for battle data
- **Redis** - Real-time session and cache management
- **Socket.io** - WebSocket communication layer

### Infrastructure
- **Docker** - Containerization and environment consistency
- **Docker Compose** - Multi-service development environment
- **Custom Code Sandbox** - Secure code execution environment

## 🎮 Gameplay Mechanics

### Battle Flow
1. **Lobby Phase** (2-5 minutes)
   - Players join with battle code
   - Chat and social features
   - Battle settings customization

2. **Countdown** (30 seconds)
   - Problem difficulty revealed
   - Strategy planning phase

3. **Coding Phase** (30-45 minutes)
   - Problem statement revealed
   - Real-time code editing and testing
   - Regular elimination waves

4. **Elimination System**
   - **Time-based**: Slowest solvers eliminated periodically
   - **Performance-based**: Failed test cases lead to elimination
   - **Power-up induced**: Special abilities can eliminate opponents

5. **Victory Conditions**
   - Last player with working solution wins
   - Tie-breakers: code quality, execution speed

### Problem Selection
Problems are selected based on:
- **Battle phase** (easy → medium → hard progression)
- **Player skill levels** (adaptive difficulty)
- **Theme variations** (arrays, DP, graphs, etc.)

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `GET /api/auth/session` - Current session

### Battles
- `POST /api/battles/create` - Create new battle
- `POST /api/battles/join` - Join existing battle
- `GET /api/battles/:id` - Get battle status
- `WS /battles/:id` - Real-time battle events

### Problems
- `GET /api/problems/random` - Get random problem
- `POST /api/problems/validate` - Validate solution

## 🐳 Docker Development

### Services
- **web**: Next.js application (port 3000)
- **mongodb**: Database (port 27017)
- **redis**: Cache and sessions (port 6379)

### Useful Commands
```bash
# Start all services
docker-compose up --build

# View logs
docker-compose logs -f web

# Run specific service
docker-compose up web mongodb

# Stop services
docker-compose down

# Clean rebuild
docker-compose down && docker-compose up --build
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards
- Use TypeScript for type safety
- Follow Next.js 15 best practices
- Write comprehensive tests
- Document complex logic

## 📊 Project Status

| Component | Status | Notes |
|-----------|--------|-------|
| Foundation | ✅ Complete | Next.js 15, TypeScript, Docker |
| Database | 🚧 In Progress | MongoDB models underway |
| Authentication | 📋 Planned | NextAuth.js integration |
| Battle System | 📋 Planned | Core gameplay logic |
| UI Components | 📋 Planned | React components |

## 🏆 Roadmap

### Phase 1: MVP (Current)
- Basic battle creation and joining
- Real-time code editor
- Problem solving and validation
- Simple elimination system

### Phase 2: Enhanced Gameplay
- Power-up system
- Spectator mode
- Player rankings and ELO
- Battle history and analytics

### Phase 3: Platform Features
- Tournament system
- Social features (friends, clans)
- Custom problem creation
- Mobile application

## 🐛 Known Issues

- None yet! We're just getting started.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by competitive programming platforms (LeetCode, Codeforces)
- Battle royale gameplay concepts (Fortnite, Apex Legends)
- Real-time coding platforms (CodePen, JSFiddle)

---

**Ready to battle?** Join the development and help build the future of competitive programming! 🚀

*"In the arena of code, only the strongest algorithms survive."*