import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import type { Event } from "@/lib/types"
import { Calendar, Clock, MapPin, Users, Trophy } from "lucide-react"

interface EventCardProps {
  event: Event
  index: number
}

export function EventCard({ event, index }: EventCardProps) {
  const categoryColors: Record<string, string> = {
    CTF: "hsl(var(--cyber-cyan))",
    Techathon: "hsl(var(--cyber-pink))",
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
      <Link to={`/events/${event.slug}`} className="block h-full" onClick={() => window.scrollTo(0, 0)}>
        <motion.div
          whileHover={{ scale: 1.02, y: -5 }}
          className="relative bg-black/80 backdrop-blur-sm border-2 border-[#00FFFF]/30 hover:border-[#00FFFF] transition-all duration-300 p-6 h-full group overflow-hidden"
        >
          {/* Background Image with Gradient Overlay */}
          {event.bg_url && (
            <div className="absolute inset-0 overflow-hidden">
              {/* Background Image */}
              <img 
                src={event.bg_url} 
                alt={`${event.title} background`}
                className="w-full h-full object-cover"
              />
              
              {/* Gradient Overlay - 60% left with 30% opacity, 40% right with 60% opacity */}
              <div 
                className="absolute inset-0"
                style={{
                  background: `
                    linear-gradient(
                      to right,
                      rgba(0, 0, 0, 0.7) 0%,
                      rgba(0, 0, 0, 0.55) 60%,
                      rgba(0, 0, 0, 0.4) 100%
                    )
                  `
                }}
              />
            </div>
          )}

          {/* Event Logo with Hover Glow */}
          {event.image_url && (
            <motion.div 
              className="absolute top-4 right-4 w-16 h-16 md:w-20 md:h-20 z-10 opacity-60 group-hover:opacity-100 transition-all duration-300"
              whileHover={{ 
                scale: 1.15,
                rotate: 5
              }}
            >
              <img 
                src={event.image_url} 
                alt={`${event.title} logo`}
                className="w-full h-full object-contain transition-all duration-500 group-hover:brightness-125 group-hover:contrast-110"
                style={{
                  filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5))'
                }}
              />
              {/* Strong glow effect */}
              <div 
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500 -z-10"
                style={{
                  backgroundColor: categoryColor,
                }}
              />
            </motion.div>
          )}

          {/* Content Container - Ensure it's above background */}
          <div className="relative z-10 h-full flex flex-col">
            {/* Category badge - Fixed to not be full width */}
            <div className="flex justify-start mb-4">
              <div
                className="inline-block px-3 py-1 font-mono text-xs font-bold border bg-black/70 backdrop-blur-sm rounded-sm"
                style={{
                  color: categoryColor,
                  borderColor: categoryColor,
                  boxShadow: `0 0 8px ${categoryColor}`,
                }}
              >
                {event.category.toUpperCase()}
              </div>
            </div>

            {/* Title and Description */}
            <div className="flex-1">
              <div className="text-2xl font-bold text-[#00FFFF] mb-3 font-mono group-hover:text-[#FFD700] transition-colors pr-20">
                {event.title}
              </div>

              <p className="text-gray-200 mb-4 overflow-hidden" style={{
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical'
              }}>
                {event.description}
              </p>
            </div>

            {/* Event Details */}
            <div className="space-y-2 text-sm text-gray-300 mt-auto">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-[#00FFFF] group-hover:text-[#FFD700] transition-colors duration-300" />
                <span className="text-2xl font-bold text-[#00FFFF] font-mono group-hover:text-[#FFD700] transition-colors duration-300">
                  {event.prizepool}
                </span>
              </div>
              {/* <div className="flex items-center gap-2">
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
              </div> */}
            </div>

            {/* Hover effect line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00FFFF] via-[#FF1493] to-[#FFD700] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </div>

        </motion.div>
      </Link>
    </motion.div>
  )
}