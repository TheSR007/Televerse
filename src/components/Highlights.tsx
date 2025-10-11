import { motion, useMotionValue, useTransform, animate, PanInfo } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

// Placeholder images - replace with your actual event photos
const eventPhotos = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
    title: 'Opening Ceremony 2024',
    description: 'Grand opening with keynote speakers'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop',
    title: 'Tech Workshops',
    description: 'Students participating in hands-on sessions'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400&h=300&fit=crop',
    title: 'Hackathon Finals',
    description: 'Teams presenting their innovative projects'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=300&fit=crop',
    title: 'Industry Networking',
    description: 'Students connecting with industry leaders'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1551135049-8a33b42738b4?w=400&h=300&fit=crop',
    title: 'Award Ceremony',
    description: 'Celebrating outstanding achievements'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=300&fit=crop',
    title: 'Cultural Events',
    description: 'Traditional performances and celebrations'
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop',
    title: 'Robotics Competition',
    description: 'Teams showcasing their robotic creations'
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
    title: 'Closing Ceremony',
    description: 'Final celebrations and farewells'
  }
];

export const Highlights = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  // Auto-scroll functionality
  useEffect(() => {
    if (isDragging) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % eventPhotos.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isDragging]);

  // Update x position when currentIndex changes
  useEffect(() => {
    if (carouselRef.current && !isDragging) {
      const containerWidth = carouselRef.current.offsetWidth;
      const newX = -currentIndex * (containerWidth * 0.8); // 80% of container width per item
      animate(x, newX, { type: "spring", stiffness: 100, damping: 20 });
    }
  }, [currentIndex, isDragging, x]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    
    if (carouselRef.current) {
      const containerWidth = carouselRef.current.offsetWidth;
      const dragThreshold = containerWidth * 0.1; // 10% of container width
      
      if (info.offset.x < -dragThreshold && currentIndex < eventPhotos.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else if (info.offset.x > dragThreshold && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
      } else {
        // Return to current position
        const newX = -currentIndex * (containerWidth * 0.8);
        animate(x, newX, { type: "spring", stiffness: 100, damping: 20 });
      }
    }
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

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

        {/* Photo Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Arrows */}
          <button
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/50 hover:bg-cyan-500/20 p-3 rounded-full neon-border disabled:opacity-30 transition-all"
          >
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => setCurrentIndex(prev => Math.min(eventPhotos.length - 1, prev + 1))}
            disabled={currentIndex === eventPhotos.length - 1}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/50 hover:bg-cyan-500/20 p-3 rounded-full neon-border disabled:opacity-30 transition-all"
          >
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden rounded-xl neon-border bg-black/20 backdrop-blur-sm">
            <motion.div
              ref={carouselRef}
              className="flex cursor-grab active:cursor-grabbing py-8 px-4"
              style={{ x }}
              drag="x"
              dragConstraints={{ left: -1000, right: 0 }}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              whileTap={{ cursor: "grabbing" }}
            >
              {eventPhotos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  className="flex-shrink-0 px-4"
                  style={{ width: '80vw', maxWidth: '600px' }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="bg-gradient-to-br from-cyan-500/10 to-pink-500/10 p-1 rounded-lg neon-border">
                    <div className="relative group overflow-hidden rounded-lg bg-black">
                      <img
                        src={photo.url}
                        alt={photo.title}
                        className="w-full h-64 md:h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="text-xl font-cyber text-cyan-400 neon-text">{photo.title}</h3>
                        <p className="text-cyan-200 text-sm font-mono">{photo.description}</p>
                      </div>
                      
                      {/* Corner accents */}
                      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </motion.div>
              ))}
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
                    ? 'bg-cyan-400 scale-125 neon-text' 
                    : 'bg-cyan-400/30 hover:bg-cyan-400/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mt-16"
        >
          <div className="neon-border bg-black/20 backdrop-blur-sm p-8 text-center relative">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400" />

            <h3 className="text-3xl font-cyber text-cyan-400 neon-text mb-6">
              CREATE NEW MEMORIES
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="text-cyan-400 font-mono mb-2">{'>'} CAPTURE</div>
                <p className="text-cyan-200 text-sm">
                  Document your journey through photos and videos
                </p>
              </div>
              <div>
                <div className="text-cyan-400 font-mono mb-2">{'>'} CONNECT</div>
                <p className="text-cyan-200 text-sm">
                  Meet like-minded innovators and build lasting relationships
                </p>
              </div>
              <div>
                <div className="text-cyan-400 font-mono mb-2">{'>'} CELEBRATE</div>
                <p className="text-cyan-200 text-sm">
                  Be part of our growing community of tech enthusiasts
                </p>
              </div>
            </div>

            <div className="scan-line absolute inset-0 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};