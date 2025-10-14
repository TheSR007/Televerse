import { useEffect, useState } from 'react';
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

  useEffect(() => {
    const targetDate = new Date('2025-11-20T00:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-10" />
      <div className="scan-line absolute inset-0 pointer-events-none" />
      
      {/* Floating Elements */}
      {/* <div className="absolute top-20 left-10 text-secondary opacity-30 text-6xl animate-float">
        {'</>'}
      </div>
      <div className="absolute bottom-20 right-10 text-accent opacity-30 text-6xl animate-float" style={{ animationDelay: '1s' }}>
        {'{}'}
      </div> */}

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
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
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="glitch" data-text="TeleVerse 1.0">TeleVerse 1.0</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl sm:text-2xl md:text-3xl lg:text-5xl text-primary mb-4 font-cyber neon-text-yellow-half px-1"
          >
            Shaped by Signal Ruled by Code
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 font-mono"
          >
            November 20-22, 2025 | CUET Campus
          </motion.p>

          {/* Countdown Timer */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto mb-12">
            {timeUnits.map((unit, index) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, type: 'spring' }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="neon-border bg-card p-6 md:p-8 rounded-none relative overflow-hidden group hover:animate-glow">
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <motion.div
                    key={unit.value}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-5xl md:text-7xl font-cyber text-primary neon-text-yellow relative z-10"
                  >
                    {unit.value.toString().padStart(2, '0')}
                  </motion.div>
                  
                  <div className="text-sm md:text-lg text-secondary font-mono mt-2 relative z-10">
                    {unit.label.toUpperCase()}
                  </div>

                  {/* Corner Accents */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col md:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              onClick={() => scrollToSection('#events')}
              className="cyber-button px-8 py-4 bg-primary text-primary-foreground font-cyber text-lg neon-border hover:scale-105 transition-transform"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              EXPLORE EVENTS
              {/* Coming Soon */}
            </motion.button>
            
            <motion.button
              onClick={() => scrollToSection('#about')}
              className="cyber-button px-8 py-4 bg-transparent text-secondary font-cyber text-lg neon-border hover:bg-secondary/10 hover:scale-105 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              LEARN MORE
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
