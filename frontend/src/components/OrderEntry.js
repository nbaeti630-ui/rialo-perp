import React, { useState } from 'react';

function OrderEntry() {
  const [side, setSide] = useState('buy');
  const [price, setPrice] = useState('1842.50');
  const [size, setSize] = useState('');

  return (
    <div className="glass-card p-4 space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9ca3af]">Order Entry</h2>
      <div className="flex rounded-xl overflow-hidden border border-[#2a2d35]">
        <button
          onClick={() => setSide('buy')}
          className={`flex-1 py-2 text-sm font-semibold transition-colors ${
            side === 'buy' ? 'bg-[#00d395] text-black' : 'bg-[#111318] text-[#9ca3af]'
          }`}
        >
          Buy
        </button>
        <button
          onClick={() => setSide('sell')}
          className={`flex-1 py-2 text-sm font-semibold transition-colors ${
            side === 'sell' ? 'bg-[#ff5555] text-white' : 'bg-[#111318] text-[#9ca3af]'
          }`}
        >
          Sell
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-xs text-[#6b7280] mb-1 block">Price</label>
          <input
            className="input-field font-mono text-sm"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs text-[#6b7280] mb-1 block">Size</label>
          <input
            className="input-field font-mono text-sm"
            placeholder="0.00"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          />
        </div>
      </div>
      <button className={`w-full py-3 rounded-xl font-semibold text-sm transition-transform hover:scale-[1.01] ${
        side === 'buy' ? 'btn-buy' : 'btn-sell'
      }`}>
        {side === 'buy' ? 'Long' : 'Short'} RIALO
      </button>
      <p className="text-xs text-[#6b7280] text-center">
        Mock interface — connect wallet & engine to enable live trading
      </p>
    </div>
  );
}

export default OrderEntry;
