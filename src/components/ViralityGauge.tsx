import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface ViralityGaugeProps {
  score: number;
  size?: number;
  animated?: boolean;
}

export function ViralityGauge({ score, size = 200, animated = true }: ViralityGaugeProps) {
  const [currentScore, setCurrentScore] = useState(animated ? 0 : score);

  useEffect(() => {
    if (!animated) return;
    const timer = setTimeout(() => setCurrentScore(score), 300);
    return () => clearTimeout(timer);
  }, [score, animated]);

  const radius = (size - 20) / 2;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (currentScore / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return "hsl(142, 71%, 45%)";
    if (s >= 60) return "hsl(217, 91%, 50%)";
    if (s >= 40) return "hsl(45, 93%, 47%)";
    return "hsl(0, 84%, 60%)";
  };

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size * 0.65 }}>
      <svg width={size} height={size * 0.65} viewBox={`0 0 ${size} ${size * 0.65}`}>
        {/* Background arc */}
        <path
          d={`M 10 ${size * 0.6} A ${radius} ${radius} 0 0 1 ${size - 10} ${size * 0.6}`}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Score arc */}
        <motion.path
          d={`M 10 ${size * 0.6} A ${radius} ${radius} 0 0 1 ${size - 10} ${size * 0.6}`}
          fill="none"
          stroke={getColor(currentScore)}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
        <motion.span
          className="text-3xl font-display font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {Math.round(currentScore)}%
        </motion.span>
        <span className="text-xs text-muted-foreground font-medium">Virality Score</span>
      </div>
    </div>
  );
}
