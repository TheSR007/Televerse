import { motion, useMotionValue, useTransform, animate, PanInfo } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

// Placeholder images - replace with your actual event photos
const eventPhotos = [
  {
    id: 1,
    url: '/memories/1.webp',
    title: 'Rally by Students',
    description: 'Ignition of Infixon'
  },
  {
    id: 2,
    url: '/memories/2.webp',
    title: 'Rally by Teachers',
    description: 'Ignition of Infixon'
  },
  {
    id: 3,
    url: '/memories/3.webp',
    title: 'Opening ceremony',
    description: 'Opening Ceremony at Auditorium'
  },
  {
    id: 4,
    url: '/memories/4.webp',
    title: 'Audience',
    description: 'Audience at Auditorium'
  },
  {
    id: 5,
    url: '/memories/5.webp',
    title: 'Award Ceremony',
    description: 'Celebrating outstanding achievements'
  },
  {
    id: 6,
    url: '/memories/6.webp',
    title: 'ETE family',
    description: 'Group photo of ETE family batch 18 to 22'
  },
  {
    id: 7,
    url: '/memories/7.webp',
    title: 'Infixon Organizers',
    description: 'Organizers on the stage'
  },
  {
    id: 8,
    url: '/memories/8.webp',
    title: 'Cultural Events',
    description: "Traditional performances and celebrations"
  },  {
    id: 9,
    url: '/memories/9.webp',
    title: 'Prize Giving',
    description: 'Prize Giving of Cultural Events'
  },
];

export const Memories = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [direction, setDirection] = useState(0); // 0: no direction, 1: next, -1: previous
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll functionality
  useEffect(() => {
    if (isDragging) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % eventPhotos.length);
      setImageLoaded(false);
    }, 6000);

    return () => clearInterval(interval);
  }, [isDragging]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    
    const dragThreshold = 50; // pixels
    
    if (info.offset.x < -dragThreshold && currentIndex < eventPhotos.length - 1) {
      setDirection(1);
      setCurrentIndex(prev => prev + 1);
      setImageLoaded(false);
    } else if (info.offset.x > dragThreshold && currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(prev => prev - 1);
      setImageLoaded(false);
    } else {
      setDirection(0);
    }
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setImageLoaded(false);
  };

  const nextImage = () => {
    setDirection(1);
    setCurrentIndex(prev => (prev + 1) % eventPhotos.length);
    setImageLoaded(false);
  };

  const prevImage = () => {
    setDirection(-1);
    setCurrentIndex(prev => prev === 0 ? eventPhotos.length - 1 : prev - 1);
    setImageLoaded(false);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const currentPhoto = eventPhotos[currentIndex];

  // Slide variants for smooth transitions
// Slide variants for smooth transitions
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.95
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
    scale: 0.95
  })
};

const slideTransition = {
  type: "tween" as const,
  ease: "easeOut",
  duration: 1
};

  // Text animation variants
  const textVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      filter: "blur(10px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <section id="memories" className="relative py-20 overflow-hidden bg-cyber-black/50">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="scan-line absolute inset-0 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text">
            EVENT MEMORIES
          </h2>
          <motion.div
            className="inline-block h-1 w-36"
            style={{
              background: "linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)))",
            }}
            animate={{
              scaleX: [1, 1.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Single Image Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Carousel Container */}
          <div className="overflow-hidden rounded-2xl bg-black/20 backdrop-blur-sm mx-4 md:mx-8">
            <motion.div
              ref={containerRef}
              className="relative aspect-[4/3] md:aspect-[16/9] w-full"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              whileTap={{ cursor: "grabbing" }}
            >
              {/* Main Image with Smooth Transition */}
              <motion.div
                key={currentIndex}
                className="relative w-full h-full rounded-2xl overflow-hidden"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={slideTransition}
              >
                <img
                  src={currentPhoto.url}
                  alt={currentPhoto.title}
                  className="w-full h-full object-cover"
                  onLoad={handleImageLoad}
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                
                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  {/* For the title */}
                  <motion.h3 
                    className="text-2xl md:text-4xl font-cyber text-cyan-400 neon-text mb-2"
                    key={`title-${currentIndex}`}
                    initial="hidden"
                    animate="visible"
                    variants={textVariants}
                    transition={{ 
                      duration: 0.6,
                      ease: [0.25, 0.46, 0.45, 0.94],
                      delay: 0.3
                    }}
                  >
                    {currentPhoto.title}
                  </motion.h3>

                  {/* For the description   */}
                  <motion.p 
                    className="text-cyan-200 text-lg md:text-xl font-mono"
                    key={`desc-${currentIndex}`}
                    initial="hidden"
                    animate="visible"
                    variants={textVariants}
                    transition={{ 
                      duration: 0.6,
                      ease: [0.25, 0.46, 0.45, 0.94],
                      delay: 0.5
                    }}
                  >
                    {currentPhoto.description}
                  </motion.p>
                </div>

                {/* Loading State */}
                {!imageLoaded && (
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center bg-black/50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ 
                        duration: 1, 
                        repeat: Infinity, 
                        ease: "linear" 
                      }}
                    />
                  </motion.div>
                )}
              </motion.div>

              {/* Navigation Arrows */}
              {/* <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-cyan-500/40 p-3 md:p-4 rounded-full backdrop-blur-sm transition-all duration-300 group"
              >
                <motion.svg 
                  className="w-6 h-6 md:w-8 md:h-8 text-cyan-400 group-hover:text-white transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </motion.svg>
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-cyan-500/40 p-3 md:p-4 rounded-full backdrop-blur-sm transition-all duration-300 group"
              >
                <motion.svg 
                  className="w-6 h-6 md:w-8 md:h-8 text-cyan-400 group-hover:text-white transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </motion.svg>
              </button> */}

              {/* Image Counter */}
              {/* <motion.div 
                className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <span className="text-cyan-400 font-mono text-sm">
                  {currentIndex + 1} / {eventPhotos.length}
                </span>
              </motion.div> */}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <motion.div 
            className="flex justify-center mt-8 space-x-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {eventPhotos.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-cyan-400 scale-125 shadow-lg shadow-cyan-400/50' 
                    : 'bg-cyan-400/30 hover:bg-cyan-400/50'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  scale: index === currentIndex ? 1.3 : 1
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 17
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};