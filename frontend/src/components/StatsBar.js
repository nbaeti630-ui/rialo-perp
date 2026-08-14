import React from 'react';

function StatsBar() {
  const stats = [
    { label: '24h Volume', value: '$12.4M', change: '+4.2%' },
    { label: 'Open Interest', value: '$38.1M', change: '+1.8%' },
    { label: 'Funding Rate', value: '0.0100%', change: '1h' },
    { label: 'Traders', value: '2,847', change: '+128' },
  ];

  return (
    <div className="border-b border-[#2a2d35] bg-[#111318]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-wrap gap-4 justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff5c1d] to-[#ff8c5a] flex items-center justify-center text-black font-bold text-xs">
              RP
            </div>
            <span className="font-semibold tracking-wide">RIALO PERP</span>
          </div>
          <div className="flex flex-wrap gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-right">
                <p className="text-[10px] uppercase tracking-wider text-[#6b7280]">{stat.label}</p>
                <p className="text-sm font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsBar;
