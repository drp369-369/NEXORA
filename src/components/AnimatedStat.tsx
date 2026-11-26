import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedStatProps {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export const AnimatedStat: React.FC<AnimatedStatProps> = ({
  value,
  suffix,
  label,
  sublabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = Math.ceil(duration / stepTime);
    const increment = value / steps;

    const timer = window.setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        window.clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, stepTime);

    return () => window.clearInterval(timer);
  }, [isInView, value]);

  return (
    <div
      ref={ref}
      className="glass-card rounded-2xl p-6 text-center transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="text-4xl font-extrabold tracking-tight text-gradient-brand sm:text-5xl">
        {displayValue}
        {suffix}
      </div>
      <p className="mt-2.5 text-sm font-semibold text-white sm:text-base">{label}</p>
      <p className="mt-1 text-[11px] font-medium tracking-wide text-[#A3AAC0]/80 uppercase">
        {sublabel}
      </p>
    </div>
  );
};
