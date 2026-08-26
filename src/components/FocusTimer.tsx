"use client";

import { useState, useEffect } from "react";

export default function FocusTimer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      // Play a simple beep sound
      try {
        const audio = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU');
        audio.play().catch(() => {});
      } catch (e) {}

      if (mode === 'focus') {
        setMode('break');
        setTimeLeft(5 * 60); // 5 min break
      } else {
        setMode('focus');
        setTimeLeft(25 * 60); // 25 min focus
      }
      setIsActive(false); // Pause when switching modes so it doesn't auto-start
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-black/80 border border-white/20 px-6 py-3 rounded-full backdrop-blur-xl shadow-2xl hover:scale-105 transition-transform">
      {/* Mode toggle */}
      <button 
        onClick={() => {
          setIsActive(false);
          setMode(mode === 'focus' ? 'break' : 'focus');
          setTimeLeft(mode === 'focus' ? 5 * 60 : 25 * 60);
        }}
        className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition-colors ${mode === 'focus' ? 'text-red-400 bg-red-400/10' : 'text-green-400 bg-green-400/10'}`}
      >
        {mode}
      </button>

      {/* Time display */}
      <span className="font-mono font-bold text-2xl text-white/90 w-[5ch] text-center">
        {formattedTime}
      </span>

      {/* Controls */}
      <div className="flex items-center gap-2 border-l border-white/20 pl-3">
        <button 
          onClick={toggleTimer}
          className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
        >
          {isActive ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
          )}
        </button>
        <button 
          onClick={resetTimer}
          className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
        </button>
      </div>
    </div>
  );
}
