import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const clubPartners = ['RMA', 'CCC', 'CSC', 'IEEE_CS_CUET', 'IEEE_CS_GUB', 'IEEE_CUET', 'IEEE_BUET', 'IEEE_USB', 'IEEE_UIU', 'IEEE_RAS_IUT', 'IEEE_RAS_IIUC', 'IUT_RS', 'DAIC', 'NSUCEC', 'PUCR', 'PUCC', 'EDURS', 'PCU', 'BGCTUB_ITC', 'NSTU_MC', 'MIST_IC', 'BMEC_CUET', 'BUCC', 'CUITS', 'MBSTUCC'];
const mediaPartners = ['CJA'];
const photographyPartners = ['CPC'];
export const ClubPartners = () => {
  const [index, setIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isDragging) return;
    const id = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % clubPartners.length);
      setImageLoaded(false);
    }, 6000);
    return () => clearInterval(id);
  }, [isDragging]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const threshold = 50;
    
    const swipe = Math.abs(info.offset.x) >= threshold || Math.abs(info.velocity.x) >= 500;
    
    if (swipe && info.offset.x < 0 || info.velocity.x < 0) {
      setDirection(1);
      setIndex((i) => (i + 1) % clubPartners.length);
      setImageLoaded(false);
    } else if (swipe && info.offset.x > 0 || info.velocity.x > 0) {
      setDirection(-1);
      setIndex((i) => (i - 1 + clubPartners.length) % clubPartners.length);
      setImageLoaded(false);
    }
  };

  const handleDotClick = (i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
    setImageLoaded(false);
  };

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0, scale: 0.95 }),
  };
  const slideTransition = { type: 'tween', ease: 'easeOut', duration: 0.8 };

  return (
    <section id="club-partners" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-pink-500/10 to-yellow-500/10 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text-pink">CLUB PARTNERS</h2>
          <motion.div
            className="inline-block h-1 w-40"
            style={{ background: 'linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)))' }}
            animate={{ scaleX: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
        </motion.div>

        {/* Carousel viewport */}
        <div className="max-w-2xl mx-auto">
          <div className="overflow-hidden rounded-2xl bg-black/20 backdrop-blur-sm">
            <motion.div
              ref={containerRef}
              className="relative aspect-[4/3] md:aspect-[16/9] w-full cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={index}
                  className="absolute inset-0 flex items-center justify-center p-3.5"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={slideTransition}
                >
                  <img
                    src={`/club-partners/${clubPartners[index].toLowerCase()}.webp`}
                    alt={clubPartners[index]}
                    className="h-full w-full object-contain drop-shadow-[0_0_12px_hsl(var(--cyber-cyan))]"
                    onLoad={() => setImageLoaded(true)}
                    draggable="false"
                  />
                  {!imageLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center mt-6 space-x-3">
            {clubPartners.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => handleDotClick(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === index ? 'bg-cyan-400 scale-125 shadow-lg shadow-cyan-400/50' : 'bg-cyan-400/30 hover:bg-cyan-400/50'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                animate={{ scale: i === index ? 1.3 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const MediaPartners = () => {
  const [index, setIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const isSingleItem = mediaPartners.length <= 1;

  useEffect(() => {
    if (isDragging || isSingleItem) return;
    const id = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % mediaPartners.length);
      setImageLoaded(false);
    }, 6000);
    return () => clearInterval(id);
  }, [isDragging, isSingleItem]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    if (isSingleItem) return;
    
    const threshold = 50;
    const swipe = Math.abs(info.offset.x) >= threshold || Math.abs(info.velocity.x) >= 500;
    
    if (swipe && info.offset.x < 0 || info.velocity.x < 0) {
      setDirection(1);
      setIndex((i) => (i + 1) % mediaPartners.length);
      setImageLoaded(false);
    } else if (swipe && info.offset.x > 0 || info.velocity.x > 0) {
      setDirection(-1);
      setIndex((i) => (i - 1 + mediaPartners.length) % mediaPartners.length);
      setImageLoaded(false);
    }
  };

  const handleDotClick = (i: number) => {
    if (isSingleItem) return;
    setDirection(i > index ? 1 : -1);
    setIndex(i);
    setImageLoaded(false);
  };

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0, scale: 0.95 }),
  };
  const slideTransition = { type: 'tween', ease: 'easeOut', duration: 0.8 };

  return (
    <section id="media-partners" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-pink-500/10 to-yellow-500/10 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text-pink">MEDIA PARTNERS</h2>
          <motion.div className="inline-block h-1 w-40" style={{ background: 'linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)))' }} animate={{ scaleX: [1, 1.5, 1] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }} />
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <div className="overflow-hidden rounded-2xl bg-black/20 backdrop-blur-sm">
            <motion.div
              ref={containerRef}
              className={`relative aspect-[4/3] md:aspect-[16/9] w-full ${!isSingleItem ? 'cursor-grab active:cursor-grabbing' : ''}`}
              drag={!isSingleItem}
              dragConstraints={!isSingleItem ? { left: 0, right: 0 } : undefined}
              dragElastic={0.2}
              dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
              onDragStart={() => !isSingleItem && setIsDragging(true)}
              onDragEnd={(e, info) => !isSingleItem && handleDragEnd(e, info)}
            >
              {isSingleItem ? (
                <div className="absolute inset-0 flex items-center justify-center p-3.5">
                  <img
                    src={`/media-partners/${mediaPartners[index].toLowerCase()}.webp`}
                    alt={mediaPartners[index]}
                    className="h-full w-full object-contain drop-shadow-[0_0_12px_hsl(var(--cyber-cyan))]"
                    onLoad={() => setImageLoaded(true)}
                    draggable="false"
                  />
                  {!imageLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                </div>
              ) : (
                <AnimatePresence initial={false} custom={direction}>
                  <motion.div
                    key={index}
                    className="absolute inset-0 flex items-center justify-center p-3.5"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={slideTransition}
                  >
                    <img
                      src={`/media-partners/${mediaPartners[index].toLowerCase()}.webp`}
                      alt={mediaPartners[index]}
                      className="h-full w-full object-contain drop-shadow-[0_0_12px_hsl(var(--cyber-cyan))]"
                      onLoad={() => setImageLoaded(true)}
                      draggable="false"
                    />
                    {!imageLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              )}
            </motion.div>
          </div>

          {!isSingleItem && (
            <div className="flex justify-center mt-6 space-x-3">
              {mediaPartners.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => handleDotClick(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === index ? 'bg-cyan-400 scale-125 shadow-lg shadow-cyan-400/50' : 'bg-cyan-400/30 hover:bg-cyan-400/50'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{ scale: i === index ? 1.3 : 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export const PhotoGraphyPartners = () => {
  const [index, setIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const isSingleItem = photographyPartners.length <= 1;

  useEffect(() => {
    if (isDragging || isSingleItem) return;
    const id = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % photographyPartners.length);
      setImageLoaded(false);
    }, 6000);
    return () => clearInterval(id);
  }, [isDragging, isSingleItem]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    if (isSingleItem) return;
    
    const threshold = 50;
    const swipe = Math.abs(info.offset.x) >= threshold || Math.abs(info.velocity.x) >= 500;
    
    if (swipe && info.offset.x < 0 || info.velocity.x < 0) {
      setDirection(1);
      setIndex((i) => (i + 1) % photographyPartners.length);
      setImageLoaded(false);
    } else if (swipe && info.offset.x > 0 || info.velocity.x > 0) {
      setDirection(-1);
      setIndex((i) => (i - 1 + photographyPartners.length) % photographyPartners.length);
      setImageLoaded(false);
    }
  };

  const handleDotClick = (i: number) => {
    if (isSingleItem) return;
    setDirection(i > index ? 1 : -1);
    setIndex(i);
    setImageLoaded(false);
  };

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0, scale: 0.95 }),
  };
  const slideTransition = { type: 'tween', ease: 'easeOut', duration: 0.8 };

  return (
    <section id="photography-partners" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-pink-500/10 to-yellow-500/10 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text-pink">PHOTOGRAPHY PARTNERS</h2>
          <motion.div className="inline-block h-1 w-40" style={{ background: 'linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)))' }} animate={{ scaleX: [1, 1.5, 1] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }} />
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <div className="overflow-hidden rounded-2xl bg-black/20 backdrop-blur-sm">
            <motion.div
              ref={containerRef}
              className={`relative aspect-[4/3] md:aspect-[16/9] w-full ${!isSingleItem ? 'cursor-grab active:cursor-grabbing' : ''}`}
              drag={!isSingleItem}
              dragConstraints={!isSingleItem ? { left: 0, right: 0 } : undefined}
              dragElastic={0.2}
              dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
              onDragStart={() => !isSingleItem && setIsDragging(true)}
              onDragEnd={(e, info) => !isSingleItem && handleDragEnd(e, info)}
            >
              {isSingleItem ? (
                <div className="absolute inset-0 flex items-center justify-center p-3.5">
                  <img
                    src={`/photography-partners/${photographyPartners[index].toLowerCase()}.webp`}
                    alt={photographyPartners[index]}
                    className="h-full w-full object-contain drop-shadow-[0_0_12px_hsl(var(--cyber-cyan))]"
                    onLoad={() => setImageLoaded(true)}
                    draggable="false"
                  />
                  {!imageLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                </div>
              ) : (
                <AnimatePresence initial={false} custom={direction}>
                  <motion.div
                    key={index}
                    className="absolute inset-0 flex items-center justify-center p-3.5"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={slideTransition}
                  >
                    <img
                      src={`/photography-partners/${photographyPartners[index].toLowerCase()}.webp`}
                      alt={photographyPartners[index]}
                      className="h-full w-full object-contain drop-shadow-[0_0_12px_hsl(var(--cyber-cyan))]"
                      onLoad={() => setImageLoaded(true)}
                      draggable="false"
                    />
                    {!imageLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              )}
            </motion.div>
          </div>

          {!isSingleItem && (
            <div className="flex justify-center mt-6 space-x-3">
              {photographyPartners.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => handleDotClick(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === index ? 'bg-cyan-400 scale-125 shadow-lg shadow-cyan-400/50' : 'bg-cyan-400/30 hover:bg-cyan-400/50'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{ scale: i === index ? 1.3 : 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};