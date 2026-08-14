import React from 'react';

function OrderBook() {
  const bids = [
    { price: '1842.50', size: '12.45', total: '12.45' },
    { price: '1842.25', size: '8.30', total: '20.75' },
    { price: '1842.00', size: '15.10', total: '35.85' },
    { price: '1841.75', size: '6.80', total: '42.65' },
    { price: '1841.50', size: '22.00', total: '64.65' },
  ];

  const asks = [
    { price: '1843.00', size: '10.20', total: '10.20' },
    { price: '1843.25', size: '14.60', total: '24.80' },
    { price: '1843.50', size: '9.40', total: '34.20' },
    { price: '1843.75', size: '18.90', total: '53.10' },
    { price: '1844.00', size: '11.30', total: '64.40' },
  ];

  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9ca3af]">Order Book</h2>
        <span className="text-xs text-[#6b7280]">RIALO / USD</span>
      </div>
      <div className="grid grid-cols-3 text-xs text-[#6b7280] mb-2 px-2">
        <span>Price</span>
        <span className="text-right">Size</span>
        <span className="text-right">Total</span>
      </div>
      <div className="space-y-1">
        {asks.slice().reverse().map((row, idx) => (
          <div key={idx} className="order-book-row text-[#ff5555]">
            <span>{row.price}</span>
            <span className="text-right">{row.size}</span>
            <span className="text-right">{row.total}</span>
            <div className="depth-bar bg-[#ff5555]" style={{ width: `${Math.min(100, Number(row.total) * 1.5)}%` }} />
          </div>
        ))}
        <div className="py-2 text-center text-sm font-semibold border-y border-[#2a2d35] my-2">
          {bids[0].price}
        </div>
        {bids.map((row, idx) => (
          <div key={idx} className="order-book-row text-[#00d395]">
            <span>{row.price}</span>
            <span className="text-right">{row.size}</span>
            <span className="text-right">{row.total}</span>
            <div className="depth-bar bg-[#00d395]" style={{ width: `${Math.min(100, Number(row.total) * 1.5)}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderBook;
