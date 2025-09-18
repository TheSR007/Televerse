'use client';

import { motion } from 'framer-motion';

const team = [
  { name: "John Doe", role: "Organizer", image: "/placeholder-avatar1.png" },
  { name: "Jane Smith", role: "Coordinator", image: "/placeholder-avatar2.png" },
  { name: "Alice Johnson", role: "Technical Head", image: "/placeholder-avatar3.png" },
  { name: "Bob Brown", role: "Marketing", image: "/placeholder-avatar4.png" },
  { name: "Charlie Wilson", role: "Logistics", image: "/placeholder-avatar5.png" },
  { name: "Diana Lee", role: "Design Lead", image: "/placeholder-avatar6.png" },
];

export default function Team() {
  return (
    <section id="team" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2 
          className="text-3xl md:text-5xl font-bold text-center mb-16 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Our Team
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <motion.div 
              key={index}
              className="text-center bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-purple-500/10 hover:border-purple-500/30 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="w-32 h-32 mx-auto bg-gray-300 rounded-full mb-4 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  {member.name.split(' ')[0][0]}{member.name.split(' ')[1][0]}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">{member.name}</h3>
              <p className="text-purple-300">{member.role}</p>
              <div className="flex justify-center space-x-4 mt-4">
                <button className="text-purple-400 hover:text-white transition-colors">
                  <span className="sr-only">Twitter</span>
                  {/* Replace with icon */}
                  🐦
                </button>
                <button className="text-purple-400 hover:text-white transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  {/* Replace with icon */}
                  🔗
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}