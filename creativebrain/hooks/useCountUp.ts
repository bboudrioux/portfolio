'use client';

import { useState, useEffect, useRef } from 'react';

export function useCountUp(target: number | string, active: boolean) {
  const [display, setDisplay] = useState<string>('0');
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;
    if (typeof target === 'string') {
      setDisplay(target);
      return;
    }
    const steps = 50;
    const interval = 28;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const value = Math.round((target * step) / steps);
      setDisplay(String(value));
      if (step >= steps) {
        clearInterval(timer);
        setDisplay(String(target));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [active, target]);

  return display;
}
