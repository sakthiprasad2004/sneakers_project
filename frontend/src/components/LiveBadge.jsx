import React from 'react';
import Countdown from './Countdown.jsx';

const LiveBadge = ({ isLiveDrop, dropTime, status }) => {
  if (!isLiveDrop) return null;

  const state = status || 'coming-soon';
  const label = state === 'sold-out' ? 'Sold Out' : state === 'live' ? 'Live Now' : 'Coming Soon';

  return (
    <div className="flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 shadow-soft">
      <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_0_4px_rgba(190,242,100,0.3)]" />
      <span className="text-xs font-semibold text-white">{label}</span>
      {dropTime && state !== 'sold-out' && <Countdown dropTime={dropTime} />}
    </div>
  );
};

export default LiveBadge;
