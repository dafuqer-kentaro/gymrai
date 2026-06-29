import React from 'react';

interface ProgressRingProps {
  radius: number;
  stroke: number;
  progress: number;
  color?: string;
  label?: string;
  valueText?: string;
}

export default function ProgressRing({ 
  radius, 
  stroke, 
  progress, 
  color = 'var(--color-primary-fixed)',
  label,
  valueText
}: ProgressRingProps) {
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const safeProgress = Math.min(Math.max(progress, 0), 100);
  const strokeDashoffset = circumference - (safeProgress / 100) * circumference;
  
  const isOverachieving = progress > 100;

  return (
    <div className="relative inline-flex flex-col items-center justify-center">
      <svg
        height={radius * 2}
        width={radius * 2}
        className="transform -rotate-90"
      >
        <circle
          stroke="rgba(255, 255, 255, 0.1)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke={isOverachieving ? '#ffffff' : color}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.5s ease-in-out' }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className={isOverachieving ? 'neon-glow-strong' : ''}
        />
      </svg>
      {(label || valueText) && (
        <div className="absolute flex flex-col items-center justify-center text-center">
          {valueText && <span className="font-display-lg text-[32px] md:text-[48px] leading-none" style={{ color: isOverachieving ? '#ffffff' : color }}>{valueText}</span>}
          {label && <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim mt-1">{label}</span>}
        </div>
      )}
    </div>
  );
}
