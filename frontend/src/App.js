import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import TradingInterface from './components/TradingInterface';

function App() {
  const [launched, setLaunched] = useState(false);

  return launched ? <TradingInterface /> : <LandingPage onLaunchApp={() => setLaunched(true)} />;
}

export default App;
