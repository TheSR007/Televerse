import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const clubPartners = ['RMA', 'CCC', 'CSC', 'IEEE_CS_CUET', 'IEEE_CS_GUB', 'IEEE_CUET', 'IEEE_BUET', 'IEEE_USB', 'IEEE_UIU', 'IEEE_RAS_IUT', 'IEEE_RAS_IIUC', 'IUT_RS', 'DAIC', 'NSUCEC', 'PUCR', 'PUCC', 'EDURS', 'PCU', 'BGCTUB_ITC', 'NSTU_MC', 'MIST_IC'];

export const ClubPartners = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % clubPartners.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="club-partners" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text-pink">
            CLUB PARTNERS
          </h2>
          <motion.div
            className="inline-block h-1 w-40"
            style={{
              background: "linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)))",
            }}
            animate={{ scaleX: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
        </motion.div>

        {/* Carousel viewport with glass background */}
        <div className="max-w-md mx-auto h-40 md:h-52 relative">
          <div className="absolute inset-0 bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg" />
          <AnimatePresence initial={false} custom={index}>
            <motion.img
              key={clubPartners[index]}
              src={`/club-partners/${clubPartners[index].toLowerCase()}.webp`}
              alt={`${clubPartners[index]} logo`}
              className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_0_12px_hsl(var(--cyber-cyan))] z-10"
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};