"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, MapPin, User } from "lucide-react"

interface ScheduleEvent {
  id: number
  time: string
  title: string
  speaker: string
  location: string
  description: string
  type: "keynote" | "workshop" | "panel" | "networking"
}

const scheduleData: ScheduleEvent[] = [
  {
    id: 1,
    time: "09:00 AM",
    title: "Opening Ceremony",
    speaker: "Dr. Sarah Chen",
    location: "Main Hall",
    description: "Welcome to TeleVerse 2025 - The Future of Digital Innovation",
    type: "keynote",
  },
  {
    id: 2,
    time: "10:30 AM",
    title: "AI & Machine Learning Workshop",
    speaker: "Prof. James Wilson",
    location: "Tech Lab A",
    description: "Hands-on session exploring cutting-edge AI technologies",
    type: "workshop",
  },
  {
    id: 3,
    time: "12:00 PM",
    title: "Cybersecurity Panel Discussion",
    speaker: "Multiple Speakers",
    location: "Conference Room B",
    description: "Industry experts discuss the future of digital security",
    type: "panel",
  },
  {
    id: 4,
    time: "02:00 PM",
    title: "Networking Session",
    speaker: "All Attendees",
    location: "Lounge Area",
    description: "Connect with fellow innovators and industry leaders",
    type: "networking",
  },
  {
    id: 5,
    time: "04:00 PM",
    title: "Closing Keynote",
    speaker: "Alex Rodriguez",
    location: "Main Hall",
    description: "The Road Ahead: Technology Trends for 2026",
    type: "keynote",
  },
]

const typeColors = {
  keynote: "hsl(var(--cyber-cyan))",
  workshop: "hsl(var(--cyber-pink))",
  panel: "hsl(var(--cyber-yellow))",
  networking: "hsl(var(--cyber-cyan2))",
}

export function Schedule() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null)
  const [hoveredEvent, setHoveredEvent] = useState<number | null>(null)

  return (
    <section id="schedule" className="relative py-20 overflow-hidden">
      {/* Holographic grid background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="holo-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="hsl(var(--cyber-cyan))"
                strokeWidth="0.5"
                strokeDasharray="2,2"
              />
            </pattern>
            <linearGradient id="holo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--cyber-cyan))" stopOpacity="0.3" />
              <stop offset="50%" stopColor="hsl(var(--cyber-pink))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(var(--cyber-yellow))" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#holo-grid)" />
        </svg>
      </div>

      {/* Floating data streams */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-32"
            style={{
              left: `${20 + i * 20}%`,
              background: "linear-gradient(to bottom, transparent, hsl(var(--cyber-cyan)), transparent)",
            }}
            animate={{
              y: ["-100%", "200%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.5,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-6xl font-bold mb-4"
            style={{
              color: "hsl(var(--cyber-yellow))",
              textShadow: "0 0 20px hsl(var(--cyber-yellow))",
            }}
          >
            EVENT SCHEDULE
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
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px">
            <motion.div
              className="w-full h-full"
              style={{
                background: "linear-gradient(to bottom, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)), hsl(var(--cyber-yellow)))",
              }}
              animate={{
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
              }}
            />

            {/* Animated pulse traveling down the line */}
            <motion.div
              className="absolute w-3 h-3 rounded-full -left-1"
              style={{
                backgroundColor: "hsl(var(--cyber-cyan))",
                boxShadow: "0 0 20px hsl(var(--cyber-cyan))",
              }}
              animate={{
                top: ["0%", "100%"],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
          </div>

          {/* Events */}
          <div className="space-y-12">
            {scheduleData.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                onMouseEnter={() => setHoveredEvent(event.id)}
                onMouseLeave={() => setHoveredEvent(null)}
              >
                {/* Timeline node */}
                <motion.div
                  className="absolute left-8 md:left-1/2 w-6 h-6 -ml-3 rounded-full border-4 z-10"
                  style={{
                    borderColor: typeColors[event.type],
                    backgroundColor: "hsl(var(--cyber-black))",
                  }}
                  animate={{
                    scale: hoveredEvent === event.id ? 1.5 : 1,
                    boxShadow:
                      hoveredEvent === event.id
                        ? `0 0 30px ${typeColors[event.type]}`
                        : `0 0 10px ${typeColors[event.type]}`,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Event card */}
                <motion.div
                  className={`w-full md:w-[calc(50%-3rem)] ml-20 md:ml-0 ${index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"}`}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                >
                  <div
                    className="relative p-6 border-2 backdrop-blur-sm cursor-pointer transition-all"
                    style={{
                      borderColor: hoveredEvent === event.id ? typeColors[event.type] : "hsl(var(--cyber-cyan))",
                      backgroundColor: "rgba(5, 10, 14, 0.8)",
                      boxShadow: hoveredEvent === event.id ? `0 0 30px ${typeColors[event.type]}` : "none",
                    }}
                  >
                    {/* Scan lines effect */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none overflow-hidden"
                      style={{
                        background:
                          "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.03) 2px, rgba(0,240,255,0.03) 4px)",
                      }}
                    />

                    {/* Corner accents */}
                    <div
                      className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2"
                      style={{ borderColor: typeColors[event.type] }}
                    />
                    <div
                      className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2"
                      style={{ borderColor: typeColors[event.type] }}
                    />

                    {/* Event type badge */}
                    <motion.div
                      className="inline-block px-3 py-1 mb-3 text-xs font-mono tracking-wider border"
                      style={{
                        borderColor: typeColors[event.type],
                        color: typeColors[event.type],
                        backgroundColor: `${typeColors[event.type]}15`,
                      }}
                      animate={{
                        opacity: [0.7, 1, 0.7],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    >
                      {event.type.toUpperCase()}
                    </motion.div>

                    {/* Time */}
                    <div className="flex items-center gap-2 mb-2">
                      <Clock size={16} style={{ color: "hsl(var(--cyber-cyan))" }} />
                      <span className="font-mono text-sm" style={{ color: "hsl(var(--cyber-cyan))" }}>
                        {event.time}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="text-xl md:text-2xl font-bold mb-2"
                      style={{
                        color: "hsl(var(--cyber-white))",
                        textShadow: hoveredEvent === event.id ? `0 0 10px ${typeColors[event.type]}` : "none",
                      }}
                    >
                      {event.title}
                    </h3>

                    {/* Speaker */}
                    <div className="flex items-center gap-2 mb-2">
                      <User size={16} style={{ color: "hsl(var(--cyber-pink))" }} />
                      <span className="text-sm" style={{ color: "hsl(var(--cyber-pink))" }}>
                        {event.speaker}
                      </span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin size={16} style={{ color: "hsl(var(--cyber-yellow))" }} />
                      <span className="text-sm" style={{ color: "hsl(var(--cyber-yellow))" }}>
                        {event.location}
                      </span>
                    </div>

                    {/* Description (expandable) */}
                    <AnimatePresence>
                      {selectedEvent === event.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div
                            className="pt-3 mt-3 border-t text-sm leading-relaxed"
                            style={{
                              borderColor: "hsl(var(--cyber-cyan))",
                              color: "hsl(var(--cyber-white))",
                            }}
                          >
                            {event.description}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Glitch effect on hover */}
                    {hoveredEvent === event.id && (
                      <motion.div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          mixBlendMode: "screen",
                          backgroundColor: typeColors[event.type],
                        }}
                        animate={{
                          opacity: [0, 0.05, 0],
                        }}
                        transition={{
                          duration: 0.2,
                          repeat: Number.POSITIVE_INFINITY,
                        }}
                      />
                    )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap justify-center gap-4"
        >
          {Object.entries(typeColors).map(([type, color]) => (
            <div key={type} className="flex items-center gap-2 px-4 py-2 border" style={{ borderColor: color }}>
              <motion.div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              />
              <span className="text-sm font-mono" style={{ color }}>
                {type.toUpperCase()}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
