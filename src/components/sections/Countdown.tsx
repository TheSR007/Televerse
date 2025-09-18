'use client';

import { useEffect, useState } from 'react';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const eventDate = new Date('2025-11-20T09:00:00');
      const now = new Date();
      const difference = eventDate.getTime() - now.getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl md:text-6xl font-bold mb-12 text-cyber-cyan animate-glow">
        Event Starts In
      </h2>
      <div className="flex justify-center space-x-4 md:space-x-8">
        <TimeUnit value={timeLeft.days} label="Days" />
        <TimeUnit value={timeLeft.hours} label="Hours" />
        <TimeUnit value={timeLeft.minutes} label="Minutes" />
        <TimeUnit value={timeLeft.seconds} label="Seconds" />
      </div>
    </section>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center animate-float">
      <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center bg-cyber-black/30 backdrop-blur-md rounded-lg border border-cyber-cyan/30 shadow-lg shadow-cyber-cyan/20">
        <span className="text-2xl md:text-4xl font-bold text-cyber-yellow">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="mt-2 text-sm md:text-md text-cyber-cyan">{label}</span>
    </div>
  );
}