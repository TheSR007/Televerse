import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import type { Event } from "@/lib/types"
import { Trophy, ExternalLink } from "lucide-react"

interface EventCardProps {
  event: Event
  index: number
}

export function EventCard({ event, index }: EventCardProps) {
  const categoryColors: Record<string, string> = {
    CTF: "hsl(var(--cyber-cyan))",
    Techathon: "hsl(var(--cyber-pink))",
    Hackathon: "hsl(var(--cyber-yellow))",
    AIQuest: "hsl(var(--cyber-purple))",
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
       <div className="block h-full">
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
            <div className="space-y-2 text-sm text-gray-300 mt-auto mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-[#00FFFF] group-hover:text-[#FFD700] transition-colors duration-300" />
                <span className="text-2xl font-bold text-[#00FFFF] font-mono group-hover:text-[#FFD700] transition-colors duration-300">
                  {event.prizepool}
                </span>
              </div>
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

            {/* Buttons Container */}
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              {/* Learn More Button - Cyber Cyan */}
              <Link 
                to={`/events/${event.slug}`}
                className="flex-1"
                onClick={() => window.scrollTo(0, 0)}
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-4 py-2 border border-[#00FFFF] text-[#00FFFF] font-mono font-bold text-sm hover:bg-[#00FFFF] hover:text-black transition-all duration-300 rounded-sm group/learnmore"
                >
                  <span className="flex items-center justify-center gap-2">
                    Learn More
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full group-hover/learnmore:bg-black transition-colors duration-300" />
                  </span>
                </motion.button>
              </Link>

              {/* Register Now Button - Cyber Yellow */}
              {/* {event.title === "AI-FICATION" ? ( */}
                <motion.button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="flex-1 w-full px-4 py-2 bg-gradient-to-r from-gray-400 to-gray-500 text-gray-600 font-mono font-bold text-sm flex items-center justify-center gap-2 rounded-sm opacity-70 cursor-not-allowed select-none"
                >
                  Registration Closed
                  <ExternalLink className="w-4 h-4" />
                </motion.button>
              {/* ) : (
                <motion.a
                  href={event.registration_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1"
                >
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black font-mono font-bold text-sm hover:shadow-md hover:shadow-[#FFD700]/30 transition-all duration-300 rounded-sm group/register">
                    <span className="flex items-center justify-center gap-2">
                      Register Now
                      <div className="w-2 h-2 bg-black rounded-full group-hover/register:bg-[#FFD700] transition-colors duration-300" />
                    </span>
                  </button>
                </motion.a>
              )} */}
            </div>

            {/* Hover effect line */}
            {/* <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#00FFFF] via-[#FF1493] to-[#FFD700] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" /> */}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}