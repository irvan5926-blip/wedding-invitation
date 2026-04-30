import { useEffect, useState } from 'react';

export type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

const compute = (target: number): Countdown => {
  const diff = target - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, done: false };
};

export const useCountdown = (iso: string): Countdown => {
  const target = new Date(iso).getTime();
  const [c, setC] = useState<Countdown>(() => compute(target));

  useEffect(() => {
    const id = window.setInterval(() => setC(compute(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return c;
};
