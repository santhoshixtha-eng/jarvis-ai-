import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  icon?: React.ReactNode;
  label?: string;
  sublabel?: string;
  className?: string;
}

export function CircularProgress({
  value,
  max = 100,
  size = 120,
  strokeWidth = 6,
  color = "stroke-primary",
  icon,
  label,
  sublabel,
  className
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / max) * circumference;

  return (
    <div className={cn("flex flex-col items-center justify-center", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          <circle
            className="stroke-white/10 fill-none"
            strokeWidth={strokeWidth}
            cx={size / 2}
            cy={size / 2}
            r={radius}
          />
          <motion.circle
            className={cn("fill-none transition-all duration-1000 ease-out", color)}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            strokeLinecap="round"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            style={{ filter: `drop-shadow(0 0 8px ${color.includes('primary') ? 'rgba(129, 236, 255, 0.4)' : color.includes('tertiary') ? 'rgba(233, 102, 255, 0.4)' : 'rgba(34, 211, 238, 0.4)'})` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {icon}
        </div>
      </div>
      {label && <h3 className="font-headline text-lg font-bold mt-4">{label}</h3>}
      {sublabel && <p className="text-on-surface-variant text-[10px] tracking-[0.2em] uppercase mt-1">{sublabel}</p>}
    </div>
  );
}
