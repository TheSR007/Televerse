import { motion, useMotionValue, useTransform, animate, PanInfo } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

// Placeholder images - replace with your actual event photos
const eventPhotos = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
    title: 'Opening Ceremony 2024',
    description: 'Grand opening with keynote speakers'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop',
    title: 'Tech Workshops',
    description: 'Students participating in hands-on sessions'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=800&h=600&fit=crop',
    title: 'Hackathon Finals',
    description: 'Teams presenting their innovative projects'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop',
    title: 'Industry Networking',
    description: 'Students connecting with industry leaders'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1551135049-8a33b42738b4?w=800&h=600&fit=crop',
    title: 'Award Ceremony',
    description: 'Celebrating outstanding achievements'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=600&fit=crop',
    title: 'Cultural Events',
    description: 'Traditional performances and celebrations'
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop',
    title: 'Robotics Competition',
    description: 'Teams showcasing their robotic creations'
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
    title: 'Closing Ceremony',
    description: 'Final celebrations and farewells'
  }
];

export const Highlights = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll functionality
  useEffect(() => {
    if (isDragging) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % eventPhotos.length);
      setImageLoaded(false);
    }, 4000);

    return () => clearInterval(interval);
  }, [isDragging]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    
    const dragThreshold = 50; // pixels
    
    if (info.offset.x < -dragThreshold && currentIndex < eventPhotos.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setImageLoaded(false);
    } else if (info.offset.x > dragThreshold && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setImageLoaded(false);
    }
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    setImageLoaded(false);
  };

  const nextImage = () => {
    setCurrentIndex(prev => (prev + 1) % eventPhotos.length);
    setImageLoaded(false);
  };

  const prevImage = () => {
    setCurrentIndex(prev => prev === 0 ? eventPhotos.length - 1 : prev - 1);
    setImageLoaded(false);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const currentPhoto = eventPhotos[currentIndex];

  return (
    <section id="highlights" className="relative py-20 overflow-hidden bg-cyber-black/50">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="scan-line absolute inset-0 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text">
            EVENT MEMORIES
          </h2>
          <motion.div
            className="inline-block h-1 w-32"
            style={{
              background: "linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)), hsl(var(--cyber-yellow)))",
            }}
            animate={{
              scaleX: [1, 1.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
          <p className="text-cyan-200 mt-4 max-w-2xl mx-auto font-mono">
            Relive the best moments from previous TeleVerse events
          </p>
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
              {/* Main Image */}
              <motion.div
                className="relative w-full h-full rounded-2xl overflow-hidden"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: imageLoaded ? 1 : 0, scale: 1 }}
                transition={{ duration: 0.5 }}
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
                  <motion.h3 
                    className="text-2xl md:text-4xl font-cyber text-cyan-400 neon-text mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {currentPhoto.title}
                  </motion.h3>
                  <motion.p 
                    className="text-cyan-200 text-lg md:text-xl font-mono"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    {currentPhoto.description}
                  </motion.p>
                </div>

                {/* Loading State */}
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <motion.div
                      className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                )}
              </motion.div>

              {/* Navigation Arrows - Positioned on top of image */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-cyan-500/40 p-3 md:p-4 rounded-full backdrop-blur-sm transition-all duration-300 group"
              >
                <svg 
                  className="w-6 h-6 md:w-8 md:h-8 text-cyan-400 group-hover:text-white transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-cyan-500/40 p-3 md:p-4 rounded-full backdrop-blur-sm transition-all duration-300 group"
              >
                <svg 
                  className="w-6 h-6 md:w-8 md:h-8 text-cyan-400 group-hover:text-white transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Image Counter */}
              <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                <span className="text-cyan-400 font-mono text-sm">
                  {currentIndex + 1} / {eventPhotos.length}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {eventPhotos.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-cyan-400 scale-125 shadow-lg shadow-cyan-400/50' 
                    : 'bg-cyan-400/30 hover:bg-cyan-400/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};