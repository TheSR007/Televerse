"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, MapPin, Users } from "lucide-react"
import { useState } from "react"
import { EventModal } from "./EventModal"
import type { Event } from "@/lib/types"

interface EventCardProps {
  event: Event
  index: number
}

export function EventCard({ event, index }: EventCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const categoryColors: Record<string, string> = {
    Workshop: "#00FFFF",
    Conference: "#FF1493",
    Hackathon: "#FFD700",
    Talk: "#00FF00",
  }

  const categoryColor = categoryColors[event.category] || "#00FFFF"

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="cursor-pointer group"
      >
        <motion.div
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsModalOpen(true)}
          className="relative bg-black/60 backdrop-blur-sm border-2 border-[#00FFFF]/30 hover:border-[#00FFFF] transition-all duration-300 p-6 h-full overflow-hidden neon-border"
          style={{
            boxShadow: `
              0 0 20px ${categoryColor}40,
              inset 0 0 20px ${categoryColor}10
            `
          }}
        >
          {/* Enhanced glowing corner accent */}
          <div
            className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `linear-gradient(135deg, transparent 50%, ${categoryColor} 50%)`,
              boxShadow: `0 0 30px ${categoryColor}`,
              filter: 'blur(2px)'
            }}
          />

          {/* Enhanced category badge */}
          <div
            className="inline-block px-3 py-1 mb-4 font-mono text-xs font-bold border rounded-sm"
            style={{
              color: categoryColor,
              borderColor: categoryColor,
              boxShadow: `0 0 15px ${categoryColor}`,
              textShadow: `0 0 10px ${categoryColor}`
            }}
          >
            {event.category.toUpperCase()}
          </div>

          {/* Enhanced title with glow */}
          <h3 
            className="text-2xl font-bold mb-3 font-mono transition-colors duration-300"
            style={{
              color: categoryColor,
              textShadow: `
                0 0 10px ${categoryColor}80,
                0 0 20px ${categoryColor}60,
                0 0 30px ${categoryColor}40
              `
            }}
          >
            {event.title}
          </h3>

          <p className="text-gray-300 mb-4 line-clamp-3 leading-relaxed">
            {event.description}
          </p>

          {/* Enhanced details with better spacing */}
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 flex-shrink-0" style={{ color: "#00FFFF" }} />
              <span className="font-mono text-cyan-300">{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 flex-shrink-0" style={{ color: "#FF1493" }} />
              <span className="font-mono text-pink-300">{event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: "#FFD700" }} />
              <span className="font-mono text-yellow-300">{event.location}</span>
            </div>
            {event.max_participants && (
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 flex-shrink-0" style={{ color: "#00FF00" }} />
                <span className="font-mono text-green-300">Max: {event.max_participants}</span>
              </div>
            )}
          </div>

          {/* Enhanced hover effect line */}
          <div 
            className="absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
            style={{
              background: `linear-gradient(90deg, ${categoryColor}00, ${categoryColor}, ${categoryColor}00)`,
              boxShadow: `0 0 10px ${categoryColor}`
            }}
          />

          {/* Pulsing glow effect on hover */}
          <div 
            className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              boxShadow: `0 0 40px ${categoryColor}30`,
            }}
          />
        </motion.div>
      </motion.div>

      {/* Event Modal */}
      <EventModal 
        event={event} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  )
}