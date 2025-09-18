'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const sponsors = [
  { name: "TechCorp", logo: "/placeholder-techcorp.png" },
  { name: "InnovateX", logo: "/placeholder-innovatex.png" },
  { name: "FutureTech", logo: "/placeholder-futuretech.png" },
  { name: "DataSystems", logo: "/placeholder-datasystems.png" },
  { name: "CodeWorks", logo: "/placeholder-codeworks.png" },
  { name: "UniFoundation", logo: "/placeholder-unifoundation.png" },
];

export default function Sponsors() {
  return (
    <section id="sponsors" className="py-20 px-4 bg-black/10">
      <div className="container mx-auto">
        <motion.h2 
          className="text-3xl md:text-5xl font-bold text-center mb-16 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Our Sponsors
        </motion.h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-6xl mx-auto">
          {sponsors.map((sponsor, index) => (
            <motion.div 
              key={index}
              className="flex items-center justify-center p-4 bg-black/20 backdrop-blur-md rounded-lg border border-purple-500/10 hover:border-purple-500/30 transition-colors"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
            >
              <div className="h-16 w-16 bg-gray-300 rounded-full flex items-center justify-center text-xs text-center">
                {sponsor.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}