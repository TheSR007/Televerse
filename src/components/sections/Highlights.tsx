'use client';

import { motion } from 'framer-motion';

const highlights = [
  {
    title: "Tech Competitions",
    description: "Showcase your skills in coding, robotics, and more",
    icon: "💻",
  },
  {
    title: "Expert Talks",
    description: "Learn from industry leaders and innovators",
    icon: "🎤",
  },
  {
    title: "Cultural Events",
    description: "Enjoy performances and cultural activities",
    icon: "🎭",
  },
  {
    title: "Networking",
    description: "Connect with peers and professionals",
    icon: "🤝",
  },
];

export default function Highlights() {
  return (
    <section id="highlights" className="py-20 px-4 bg-black/10">
      <div className="container mx-auto">
        <motion.h2 
          className="text-3xl md:text-5xl font-bold text-center mb-16 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Event Highlights
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {highlights.map((item, index) => (
            <motion.div 
              key={index}
              className="text-center bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-purple-500/10 hover:border-purple-500/30 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-purple-100">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}