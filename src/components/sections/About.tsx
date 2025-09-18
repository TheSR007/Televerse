'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2 
          className="text-3xl md:text-5xl font-bold text-center mb-16 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About TeleVerse
        </motion.h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div 
            className="bg-black/20 backdrop-blur-md rounded-2xl p-8 border border-purple-500/10"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-purple-300">What is TeleVerse?</h3>
            <p className="text-lg text-purple-100">
              TeleVerse is the premier annual event that brings together students, faculty, and industry leaders 
              for a celebration of innovation, technology, and creativity. This year, we are excited to host 
              a series of competitions, seminars, and fun activities that will inspire and engage.
            </p>
          </motion.div>
          
          <motion.div 
            className="bg-black/20 backdrop-blur-md rounded-2xl p-8 border border-purple-500/10"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-purple-300">Why Attend?</h3>
            <ul className="space-y-3 text-purple-100">
              <li className="flex items-start">
                <span className="text-purple-400 mr-2">•</span>
                Network with industry professionals and alumni
              </li>
              <li className="flex items-start">
                <span className="text-purple-400 mr-2">•</span>
                Participate in exciting competitions and win prizes
              </li>
              <li className="flex items-start">
                <span className="text-purple-400 mr-2">•</span>
                Learn from expert speakers in tech seminars
              </li>
              <li className="flex items-start">
                <span className="text-purple-400 mr-2">•</span>
                Enjoy cultural performances and social events
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}