'use client';

import { motion } from 'framer-motion';

const scheduleData = [
  {
    date: "20/11/2025 - Thursday",
    events: [
      { time: "09:00 AM", name: "Rally" },
      { time: "10:00 AM", name: "Opening Ceremony" },
      { time: "04:00 PM", name: "Flashmob" }
    ]
  },
  {
    date: "21/11/2025 - Friday",
    events: [
      { time: "08:00 AM", name: "Final Round of National Competitions" },
      { time: "04:00 PM", name: "Tech Seminar" },
      { time: "05:00 PM", name: "Sports" },
      { time: "06:00 PM", name: "ETE Reunion" },
      { time: "08:00 PM", name: "Reunion Dinner" }
    ]
  },
  {
    date: "22/11/2025 - Saturday",
    events: [
      { time: "09:00 AM", name: "Final Presentation of Data-Thon" },
      { time: "10:00 AM", name: "Sports" },
      { time: "05:00 PM", name: "Closing Ceremony" },
      { time: "09:00 PM", name: "Dinner" }
    ]
  }
];

export default function Schedule() {
  return (
    <section id="schedule" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2 
          className="text-3xl md:text-5xl font-bold text-center mb-16 text-cyber-cyan"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Event Schedule
        </motion.h2>
        
        <div className="max-w-4xl mx-auto">
          {scheduleData.map((day, dayIndex) => (
            <motion.div 
              key={dayIndex}
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: dayIndex * 0.1 }}
            >
              <h3 className="text-xl md:text-2xl font-semibold mb-6 text-cyber-yellow border-b border-cyber-cyan/30 pb-2">
                {day.date}
              </h3>
              
              <div className="space-y-4">
                {day.events.map((event, eventIndex) => (
                  <motion.div 
                    key={eventIndex}
                    className="flex items-center p-4 bg-cyber-black/20 backdrop-blur-md rounded-lg border border-cyber-cyan/10 hover:border-cyber-cyan/30 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (dayIndex * 0.1) + (eventIndex * 0.05) }}
                  >
                    <div className="w-24 flex-shrink-0 text-cyber-cyan font-medium">
                      {event.time}
                    </div>
                    <div className="flex-grow text-cyber-white text-lg">
                      {event.name}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}