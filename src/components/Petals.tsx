import { useState } from 'react';

const COUNT = 14;

type Petal = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  scale: number;
  opacity: number;
};

const generate = (): Petal[] =>
  Array.from({ length: COUNT }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 8 + Math.random() * 10,
    scale: 0.6 + Math.random() * 1.2,
    opacity: 0.4 + Math.random() * 0.5,
  }));

export default function Petals() {
  const [petals] = useState<Petal[]>(() => generate());

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `scale(${p.scale})`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}
