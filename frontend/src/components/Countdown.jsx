import React, { useEffect, useState } from 'react';

const formatTime = (ms) => {
  if (ms <= 0) return 'Live now';
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s
    .toString()
    .padStart(2, '0')}`;
};

const Countdown = ({ dropTime }) => {
  const [remaining, setRemaining] = useState(() => new Date(dropTime).getTime() - Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(new Date(dropTime).getTime() - Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [dropTime]);

  return (
    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">
      {formatTime(remaining)}
    </span>
  );
};

export default Countdown;
