import { motion } from 'framer-motion';

const SCALE = 80;
const REST_X = 120;

export function MassSpringVisual({
  position,
  mass,
}: {
  position: number;
  mass: number;
}) {
  const massY = 40 + mass * 2;
  const blockX = REST_X + position * SCALE;

  return (
    <svg viewBox="0 0 400 160" className="h-40 w-full max-w-md mx-auto">
      <defs>
        <linearGradient id="massGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <line x1="20" y1="120" x2="380" y2="120" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
      <line x1="40" y1="120" x2="40" y2="30" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
      <motion.line
        x1="40"
        y1="60"
        animate={{ x2: blockX - 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        y2="60"
        stroke="#22d3ee"
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.circle
          key={i}
          cx={50 + i * ((blockX - 70) / 4)}
          cy={60 + (i % 2 === 0 ? -8 : 8)}
          r="4"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="1.5"
          animate={{ cx: 50 + i * ((blockX - 70) / 4) }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      ))}
      <motion.rect
        x={blockX - 25}
        y={massY}
        width="50"
        height="50"
        rx="8"
        fill="url(#massGrad)"
        animate={{ x: blockX - 25 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      />
      <text x="200" y="155" textAnchor="middle" fill="#71717a" fontSize="11" fontFamily="Inter">
        x(t) = {position.toFixed(3)} m
      </text>
    </svg>
  );
}
