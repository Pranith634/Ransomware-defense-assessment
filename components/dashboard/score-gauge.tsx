"use client";

import { useEffect, useState } from "react";

interface ScoreGaugeProps {
  score: number;
}

export function ScoreGauge({ score }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  const getScoreConfig = (value: number) => {
    if (value >= 70) return { stroke: "#01b574", gradEnd: "#3ee7ad", label: "Secure" };
    if (value >= 40) return { stroke: "#ffb547", gradEnd: "#ffda9f", label: "Moderate" };
    return { stroke: "#ee5d50", gradEnd: "#ff8c7f", label: "At Risk" };
  };

  const config = getScoreConfig(animatedScore);
  const circumference = 2 * Math.PI * 72;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;
  const gradId = `scoreGrad-${score}`;

  return (
    <div className="relative w-44 h-44 flex-shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={config.stroke} />
            <stop offset="100%" stopColor={config.gradEnd} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Track */}
        <circle cx="90" cy="90" r="72" fill="none" stroke="#1b254b" strokeWidth="10" />
        {/* Progress */}
        <circle
          cx="90"
          cy="90"
          r="72"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
          filter="url(#glow)"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold text-white">{animatedScore}</span>
        <span className="text-xs text-[#a3aed0]">out of 100</span>
        <span
          className="text-xs font-semibold mt-1 px-2 py-0.5 rounded-full"
          style={{ color: config.stroke, background: `${config.stroke}20` }}
        >
          {config.label}
        </span>
      </div>
    </div>
  );
}
