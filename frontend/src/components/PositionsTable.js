import React from 'react';

function PositionsTable() {
  const positions = [
    { market: 'RIALO-PERP', side: 'Long', size: '12.5', entry: '1840.00', mark: '1842.50', pnl: '+30.63', liq: '1700.00' },
    { market: 'RIALO-PERP', side: 'Short', size: '8.0', entry: '1850.00', mark: '1842.50', pnl: '+60.00', liq: '2000.00' },
  ];

  return (
    <div className="glass-card p-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9ca3af] mb-3">Positions</h2>
      <div className="overflow-x-auto">
        <table className="data-table text-sm">
          <thead>
            <tr>
              <th>Market</th>
              <th>Side</th>
              <th>Size</th>
              <th>Entry</th>
              <th>Mark</th>
              <th>PnL</th>
              <th>Liq.</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((pos, idx) => (
              <tr key={idx}>
                <td className="font-medium">{pos.market}</td>
                <td>
                  <span className={pos.side === 'Long' ? 'text-[#00d395]' : 'text-[#ff5555]'}>
                    {pos.side}
                  </span>
                </td>
                <td className="font-mono">{pos.size}</td>
                <td className="font-mono text-[#9ca3af]">{pos.entry}</td>
                <td className="font-mono">{pos.mark}</td>
                <td className="font-mono text-[#00d395]">{pos.pnl}</td>
                <td className="font-mono text-[#6b7280]">{pos.liq}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PositionsTable;
