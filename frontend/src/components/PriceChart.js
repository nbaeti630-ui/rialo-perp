import React from 'react';

function PriceChart() {
  const data = [
    { time: '10:00', price: 1840 },
    { time: '10:05', price: 1841 },
    { time: '10:10', price: 1840.5 },
    { time: '10:15', price: 1842 },
    { time: '10:20', price: 1843 },
    { time: '10:25', price: 1842.5 },
    { time: '10:30', price: 1842 },
    { time: '10:35', price: 1841.5 },
  ];

  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9ca3af]">Price Chart</h2>
        <div className="flex gap-2 text-xs text-[#6b7280]">
          <span className="text-white">1H</span>
          <span>4H</span>
          <span>1D</span>
        </div>
      </div>
      <div className="h-80 w-full">
        <div className="h-full flex items-center justify-center text-[#6b7280] text-sm">
          {data.length} data points ready — connect TradingView widget here
        </div>
      </div>
    </div>
  );
}

export default PriceChart;
