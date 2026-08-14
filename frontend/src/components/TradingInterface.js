import React, { useState } from 'react';
import OrderBook from './OrderBook';
import PriceChart from './PriceChart';
import OrderEntry from './OrderEntry';
import PositionsTable from './PositionsTable';
import StatsBar from './StatsBar';

function TradingInterface() {
  const [view, setView] = useState('chart'); // chart | orderbook | positions

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-white">
      <StatsBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
        {/* Market selector */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">RIALO-PERP</h1>
            <p className="text-xs text-[#9ca3af]">Rialo Perpetual Futures</p>
          </div>
          <div className="flex gap-2">
            {['Chart', 'Order Book', 'Positions'].map((item) => (
              <button
                key={item}
                onClick={() => setView(item.toLowerCase().replace(' ', ''))}
                className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                  view === item.toLowerCase().replace(' ', '')
                    ? 'border-[#ff5c1d] text-white'
                    : 'border-[#2a2d35] text-[#9ca3af] hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left / center */}
          <div className="lg:col-span-2 space-y-4">
            {view === 'chart' && <PriceChart />}
            {view === 'orderbook' && <OrderBook />}
            {view === 'positions' && <PositionsTable />}
          </div>

          {/* Right panel */}
          <div className="space-y-4">
            <OrderEntry />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TradingInterface;
