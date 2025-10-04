# Code Battle Royale 🏆

> **100 developers enter. 1 coder remains. The ultimate programming showdown.**

A real-time competitive programming battle royale where developers compete head-to-head to solve algorithmic challenges. Last coder standing wins!

![Battle Royale](https://img.shields.io/badge/Status-Development%20Alpha-orange)
![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

## 🎮 What is Code Battle Royale?

Imagine combining:
- **Battle Royale gameplay** (100 players, last one standing)  
- **Competitive programming** (LeetCode-style challenges)
- **Real-time coding** (live code execution and testing)
- **Social discovery** - Find your coding crew through live competition

## 🏗️ Architecture

```
code_battle_royale/
├── 📱 clients/                    # All user-facing applications
│   ├── web/                      # Next.js 15 frontend
│   ├── desktop/                  # Future Electron app
│   └── mobile/                   # Future React Native
├── 🖥️ servers/                   # Backend services
│   ├── api/                      # REST API server
│   ├── code-runner/              # Docker-based code execution
│   └── socket/                   # Real-time WebSocket server
├── 🔧 scripts/                   # Development automation
│   ├── start-dev.sh              # Smart development environment
│   ├── start-fresh.sh            # Clean rebuild script
│   └── stop-dev.sh               # Graceful shutdown
└── 🐳 compose.yml                # Container orchestration
```

## 🚀 Getting Started

### One-Command Setup
```bash
# Clone and setup
git clone https://github.com/your-username/code-battle-royale.git
cd code-battle-royale

# Start everything (auto-detects ports, handles conflicts)
./scripts/start-dev.sh
```

**What happens automatically:**
- Docker & Docker Compose detection
- Port availability checks  
- Alternative port mapping if conflicts
- Service startup and monitoring

### Access Points
- **🌐 Web Client**: http://localhost:3000
- **🔌 API Server**: http://localhost:3001
- **🏃 Code Runner**: http://localhost:3002
- **🗄️ MongoDB**: localhost:27017
- **🔴 Redis**: localhost:6379

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - App Router, React 19, TypeScript
- **Tailwind CSS** - Utility-first styling
- **Monaco Editor** - VS Code-powered editing

### Backend
- **Node.js API** - RESTful battle management
- **MongoDB** - Player data & battle state
- **Redis** - Real-time session management
- **Docker** - Secure code execution

## 🔧 Development

### Smart Scripts
```bash
# Start development environment
./scripts/start-dev.sh

# Fresh rebuild
./scripts/start-fresh.sh

# Graceful shutdown  
./scripts/stop-dev.sh
```

### Manual Control
```bash
# View logs
docker compose logs -f

# Check status
docker compose ps

# Rebuild services
docker compose up --build
```

## 🤝 Contributing

This is a solo project but all help is welcome! See [CONTRIBUTING](CONTRIBUTING) for how to get involved.

## 📜 License

MIT Licensed - See [LICENSE](LICENSE) for details.

---

*"In the arena of code, only the strongest algorithms survive."* ⚔️