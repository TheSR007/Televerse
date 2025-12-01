import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING SYSTEM...');

  const statusMessages = [
    'INITIALIZING SYSTEM...',
    'LOADING NEURAL NETWORK...',
    'ESTABLISHING CONNECTION...',
    'SYNCING CYBERNET PROTOCOLS...',
    'DECRYPTING DATA STREAMS...',
    'ACCESSING TELEVERSE...',
    'WELCOME TO THE FUTURE...'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const messageIndex = Math.floor((progress / 100) * (statusMessages.length - 1));
    setStatusText(statusMessages[messageIndex]);
  }, [progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
    >
      {/* Digital Rain Background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-secondary font-mono text-xs"
            style={{
              left: `${(i * 5) + 2}%`,
              top: '-100%',
            }}
            animate={{
              y: ['0vh', '200vh'],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'linear',
            }}
          >
            {Array.from({ length: 30 }).map((_, j) => (
              <div key={j}>{Math.random() > 0.5 ? '1' : '0'}</div>
            ))}
          </motion.div>
        ))}
      </div>

      {/* Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-10" />

      {/* Main Content */}
      <div className="relative z-10 max-w-2xl px-8 text-center">
        {/* Logo/Title */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          <h1 className="mb-8 text-6xl md:text-8xl font-cyber neon-text animate-pulse-neon">
            TeleVerse
          </h1>
          <div className="text-2xl md:text-3xl text-primary neon-text-yellow mb-12">
            2025
          </div>
        </motion.div>

        {/* Progress Bar */}
        <div className="relative mb-8">
          <div className="h-2 bg-muted neon-border overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-secondary via-primary to-accent"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            >
              <div className="h-full animate-glow" />
            </motion.div>
          </div>
          
          {/* Progress Percentage */}
          <motion.div
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-4xl font-cyber text-secondary"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {progress}%
          </motion.div>
        </div>

        {/* Status Text */}
        <motion.div
          key={statusText}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg font-mono text-primary animate-flicker"
        >
          {'>'} {statusText}
        </motion.div>

        {/* Glitch Effect Corner Brackets */}
        <div className="absolute top-0 left-0 text-6xl text-secondary opacity-50 animate-flicker">
          {'['}
        </div>
        <div className="absolute top-0 right-0 text-6xl text-accent opacity-50 animate-flicker">
          {']'}
        </div>
        <div className="absolute bottom-0 left-0 text-6xl text-accent opacity-50 animate-flicker">
          {'['}
        </div>
        <div className="absolute bottom-0 right-0 text-6xl text-secondary opacity-50 animate-flicker">
          {']'}
        </div>
      </div>

      {/* Scan Line Effect */}
      <div className="scan-line absolute inset-0 pointer-events-none" />
    </motion.div>
  );
};
