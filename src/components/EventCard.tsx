// EventCard.tsx - FIXED
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import type { Event } from "@/lib/types"
import { Calendar, Clock, MapPin, Users } from "lucide-react"

interface EventCardProps {
  event: Event
  index: number
}

export function EventCard({ event, index }: EventCardProps) {
  const categoryColors: Record<string, string> = {
    CTF: "hsl(var(--cyber-cyan))",
    Competition: "hsl(var(--cyber-pink))",
    Hackathon: "hsl(var(--cyber-yellow))",
  }

  const categoryColor = categoryColors[event.category] || "hsl(var(--cyber-cyan))"

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Link to={`/events/${event.slug}`} className="block h-full">
        <motion.div
          whileHover={{ scale: 1.02, y: -5 }}
          className="relative bg-black/80 backdrop-blur-sm border-2 border-[#00FFFF]/30 hover:border-[#00FFFF] transition-all duration-300 p-6 h-full group overflow-hidden"
        >
          {/* Glowing corner accent */}
          <div
            className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `linear-gradient(135deg, transparent 50%, ${categoryColor} 50%)`,
              boxShadow: `0 0 20px ${categoryColor}`,
            }}
          />

          {/* Category badge */}
          <div
            className="inline-block px-3 py-1 mb-4 font-mono text-xs font-bold border"
            style={{
              color: categoryColor,
              borderColor: categoryColor,
              boxShadow: `0 0 10px ${categoryColor}`,
            }}
          >
            {event.category.toUpperCase()}
          </div>

          <h3 className="text-2xl font-bold text-[#00FFFF] mb-3 font-mono group-hover:text-[#FFD700] transition-colors">
            {event.title}
          </h3>

          <p className="text-gray-300 mb-4 overflow-hidden" style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical'
          }}>
            {event.description}
          </p>

          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#00FFFF]" />
              <span className="font-mono">{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FF1493]" />
              <span className="font-mono">{event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FFD700]" />
              <span className="font-mono">{event.location}</span>
            </div>
            {event.max_participants && (
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#00FF00]" />
                <span className="font-mono">Max: {event.max_participants}</span>
              </div>
            )}
          </div>

          {/* Hover effect line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00FFFF] via-[#FF1493] to-[#FFD700] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </motion.div>
      </Link>
    </motion.div>
  )
}