import React from 'react';

function LandingPage({ onLaunchApp }) {
  return (
    <div className="min-h-screen bg-[#0a0b0e] text-white overflow-hidden">
      {/* Animated background orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#ff5c1d] rounded-full opacity-10 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#ff8c5a] rounded-full opacity-10 blur-3xl animate-float" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff5c1d] rounded-full opacity-5 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff5c1d] to-[#ff8c5a] flex items-center justify-center text-black font-bold text-lg animate-pulse-glow">
                RP
              </div>
              <div>
                <div className="text-lg font-bold tracking-wide">RIALO PERP</div>
                <div className="text-xs text-[#9ca3af]">Hyperliquid-style perpetual futures</div>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#features" className="text-[#9ca3af] hover:text-white transition-colors">Features</a>
              <a href="#protocol" className="text-[#9ca3af] hover:text-white transition-colors">Protocol</a>
              <a href="#tech" className="text-[#9ca3af] hover:text-white transition-colors">Tech</a>
              <button onClick={onLaunchApp} className="btn-primary text-xs px-4 py-2">Launch App</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#ff5c1d]/30 bg-[#ff5c1d]/10 text-xs text-[#ff8c5a] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#00d395] animate-pulse" />
            Live on Rialo Testnet
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight">
            Perpetual futures<br />
            <span className="gradient-text">reimagined on Rialo.</span>
          </h1>
          <p className="text-lg text-[#9ca3af] max-w-2xl mb-8 leading-relaxed">
            Professional-grade perp exchange with on-chain settlement, 
            sub-second matching, AI-powered risk controls, and a trading 
            interface built for serious traders.
          </p>
          <div className="flex flex-wrap gap-4 mb-12">
            <button onClick={onLaunchApp} className="btn-primary text-base px-8 py-3">
              Launch Trading App
            </button>
            <button className="px-8 py-3 rounded-xl border border-[#2a2d35] text-sm font-medium hover:border-[#ff5c1d] transition-all hover:shadow-lg hover:shadow-[#ff5c1d]/10">
              Read Documentation
            </button>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: '24h Volume', value: '$24.8M', change: '+5.2%' },
              { label: 'Open Interest', value: '$89.4M', change: '+2.1%' },
              { label: 'Traders', value: '3,847', change: '+243' },
              { label: 'Markets', value: '12', change: '+2' },
            ].map((stat, idx) => (
              <div key={idx} className="stat-card" style={{ animationDelay: `${idx * 100}ms` }}>
                <p className="text-xs text-[#9ca3af] uppercase tracking-wider mb-1">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-xs text-[#00d395] mt-1">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Built for the next generation of trading</h2>
          <p className="text-[#9ca3af] max-w-2xl mx-auto">
            Every component designed for performance, transparency, and trader experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'On-Chain Settlement',
              desc: 'All trades settle transparently on Rialo with verifiable state, immutable history, and full transparency.',
              icon: '🔗',
            },
            {
              title: 'Real-Time Risk Engine',
              desc: 'Sub-second margin checks, funding rate calculations, and liquidation logic powered by live oracle feeds.',
              icon: '⚡',
            },
            {
              title: 'Professional Trading UI',
              desc: 'Order book, depth chart, quick trade panel, and live position tracking inspired by Hyperliquid.',
              icon: '📊',
            },
          ].map((feature, idx) => (
            <div key={idx} className="glass-card p-6 animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-[#9ca3af] leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Protocol */}
      <section id="protocol" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass-card p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Protocol Architecture</h2>
              <p className="text-[#9ca3af] mb-6 leading-relaxed">
                Hybrid off-chain matching with on-chain settlement. 
                Fast execution, transparent finality, and MEV-resistant design.
              </p>
              <div className="space-y-3">
                {['Off-chain order matching engine', 'On-chain vault & settlement', 'Pyth/Chainlink oracle feeds', 'WebSocket real-time updates'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm">
                    <div className="w-6 h-6 rounded-full bg-[#ff5c1d]/20 flex items-center justify-center text-xs text-[#ff8c5a]">{idx + 1}</div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="chart-container">
              <div className="text-center text-[#6b7280] text-sm py-20">
                Architecture diagram / network topology visualization
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech */}
      <section id="tech" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-10 text-center">Technology Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Solidity', desc: 'Smart contracts' },
            { name: 'Rust/Go', desc: 'Matching engine' },
            { name: 'React', desc: 'Trading interface' },
            { name: 'WebSocket', desc: 'Real-time data' },
            { name: 'PostgreSQL', desc: 'Trade history' },
            { name: 'Redis', desc: 'Order cache' },
            { name: 'Docker', desc: 'Deployment' },
            { name: 'Chainlink', desc: 'Oracle feeds' },
          ].map((tech, idx) => (
            <div key={idx} className="glass-card p-4 text-center hover:border-[#ff5c1d] transition-all">
              <p className="text-sm font-semibold">{tech.name}</p>
              <p className="text-xs text-[#6b7280] mt-1">{tech.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass-card p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to trade perps on Rialo?</h2>
          <p className="text-[#9ca3af] mb-8 max-w-2xl mx-auto">
            Join the next generation of perpetual futures trading. 
            Built for traders, by traders.
          </p>
          <button onClick={onLaunchApp} className="btn-primary text-base px-8 py-3">
            Launch Trading App
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#2a2d35] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-[#6b7280]">
          <p>Rialo Perp — Hyperliquid-style perpetual futures on Rialo.</p>
          <p className="mt-1">Built for Rialo Challenge 2025</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
