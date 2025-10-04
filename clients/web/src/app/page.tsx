export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Enhanced grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black_70%,transparent_100%)]"></div>
      
      {/* Animated particles */}
      <div className="absolute inset-0 opacity-40">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              background: i % 3 === 0 ? '#60a5fa' : i % 3 === 1 ? '#a855f7' : '#22d3ee',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`
            }}
          />
        ))}
      </div>

      <div className="relative container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-3 bg-blue-500/10 border border-blue-500/30 rounded-full px-6 py-3 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-blue-300 tracking-wide">LIVE COMPETITION IN PROGRESS</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                CODE
              </span>
              <span className="block text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mt-2">
                ARENA
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl font-light text-blue-100 mb-6 leading-relaxed max-w-3xl mx-auto">
              Where Elite Developers Prove Their Mastery
            </p>
            
            <p className="text-lg text-blue-200/80 leading-relaxed max-w-2xl mx-auto">
              Step into the arena where programming excellence meets real-time competition. 
              Challenge your limits and showcase your problem-solving prowess.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center mb-20 animate-slide-up">
            <button className="group relative bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 px-12 py-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-blue-500/25 min-w-[200px]">
              <span className="relative z-10 flex items-center justify-center gap-3 tracking-wide">
                Enter Competition
              </span>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
            </button>
            
            <button className="group border-2 border-blue-400/60 hover:border-blue-300 hover:bg-blue-500/10 px-12 py-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm min-w-[200px]">
              <span className="flex items-center justify-center gap-3 tracking-wide">
                Create Challenge
              </span>
            </button>
          </div>

          {/* Platform Stats */}
          <div className="max-w-2xl mx-auto mb-20 animate-fade-in">
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-blue-300/70">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full border-2 border-slate-900"></div>
                  ))}
                </div>
                <span className="font-medium">Active Developers</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="font-medium">Live Battles</span>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-24">
            {[
              { value: "Rapid Matching", description: "Instant opponent pairing", icon: "⚡" },
              { value: "Skill Validation", description: "Real-time performance assessment", icon: "🎯" },
              { value: "Multi-language", description: "Support for all major languages", icon: "🌐" }
            ].map((stat, index) => (
              <div 
                key={index}
                className="text-center p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 cursor-pointer group"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <div className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-400 group-hover:bg-clip-text">
                  {stat.value}
                </div>
                <div className="text-blue-200/80 font-medium">{stat.description}</div>
              </div>
            ))}
          </div>

          {/* Value Propositions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
            {[
              {
                title: "Prove Your Expertise",
                description: "Demonstrate your programming capabilities in live competitive environments against skilled developers worldwide.",
                gradient: "from-purple-500/15 to-pink-500/15"
              },
              {
                title: "Career Advancement",
                description: "Exceptional performers gain visibility and opportunities with leading technology companies and innovative startups.",
                gradient: "from-blue-500/15 to-cyan-500/15"
              },
              {
                title: "Accelerated Learning",
                description: "Enhance your skills through challenging scenarios and learn from diverse problem-solving approaches.",
                gradient: "from-green-500/15 to-emerald-500/15"
              },
              {
                title: "Global Community",
                description: "Connect with developers across the world, share knowledge, and build your professional network.",
                gradient: "from-orange-500/15 to-red-500/15"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className={`text-left p-8 rounded-3xl bg-gradient-to-br ${feature.gradient} backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all duration-500 group cursor-pointer`}
              >
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-blue-200 group-hover:bg-clip-text">
                  {feature.title}
                </h3>
                <p className="text-blue-100/80 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Final Call to Action */}
          <div className="mt-16 p-12 rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500"></div>
            
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6">
              READY TO COMPETE?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join developers who are pushing their boundaries and advancing their careers through competitive programming.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white text-slate-900 hover:bg-blue-100 px-12 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-white/20 min-w-[180px]">
                Start Competing
              </button>
              <div className="text-blue-200/70 text-sm font-medium">
                Immediate Access • No Commitment
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}