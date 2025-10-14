import { useEffect, useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const scrollToSection = (href: string) => {
  const element = document.querySelector(href);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const animationFrameRef = useRef<number>();
  const lastUpdateRef = useRef<number>(0);

  useEffect(() => {
    const targetDate = new Date('2025-11-20T00:00:00').getTime();

    const updateCountdown = () => {
      const now = Date.now();
      
      if (now - lastUpdateRef.current < 1000) {
        animationFrameRef.current = requestAnimationFrame(updateCountdown);
        return;
      }

      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
        lastUpdateRef.current = now;
      }

      animationFrameRef.current = requestAnimationFrame(updateCountdown);
    };

    animationFrameRef.current = requestAnimationFrame(updateCountdown);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  const scrollToEvents = useCallback(() => scrollToSection('#events'), []);
  const scrollToAbout = useCallback(() => scrollToSection('#about'), []);

  return (
    <section id="countdown" className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-10" />
      <div className="scan-line absolute inset-0 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Main Title */}
          <motion.h1
            className="text-2xl sm:text-5xl md:text-7xl lg:text-8xl font-cyber mb-6 neon-text px-3"
            animate={{ textShadow: [
              '0 0 20px hsl(var(--cyber-cyan) / 0.8)',
              '0 0 40px hsl(var(--cyber-cyan) / 0.6)',
              '0 0 20px hsl(var(--cyber-cyan) / 0.8)',
            ]}}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="glitch" data-text="TeleVerse 1.0">TeleVerse 1.0</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-xl sm:text-2xl md:text-3xl lg:text-5xl text-primary mb-4 font-cyber neon-text-yellow-half px-1"
          >
            Shaped by Signal Ruled by Code
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 font-mono"
          >
            November 20-22, 2025 | CUET Campus
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-4xl mx-auto mb-12">
            {timeUnits.map((unit, index) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.3, ease: "easeOut" }}
                className="relative"
              >
                <div className="neon-border bg-card p-4 md:p-6 rounded-none relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <motion.div
                    key={unit.value}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="text-4xl md:text-6xl font-cyber text-primary neon-text-yellow relative z-10"
                  >
                    {unit.value.toString().padStart(2, '0')}
                  </motion.div>
                  
                  <div className="text-sm md:text-base text-secondary font-mono mt-2 relative z-10">
                    {unit.label.toUpperCase()}
                  </div>

                  {/* Corner Accents */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-accent" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex flex-col md:flex-row gap-3 justify-center items-center"
          >
            <motion.button
              onClick={scrollToEvents}
              className="cyber-button px-6 py-3 bg-primary text-primary-foreground font-cyber text-base neon-border transition-transform"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              EXPLORE EVENTS
            </motion.button>
            
            <motion.button
              onClick={scrollToAbout}
              className="cyber-button px-6 py-3 bg-transparent text-secondary font-cyber text-base neon-border hover:bg-secondary/10 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              LEARN MORE
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};