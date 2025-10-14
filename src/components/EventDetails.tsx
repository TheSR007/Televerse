import { useParams, Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Calendar, Clock, MapPin, Users, ArrowLeft, Trophy, ExternalLink } from "lucide-react"
import { getAllEvents } from "@/lib/event_data"

export function EventDetail() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const events = getAllEvents()
  const event = events.find(e => e.slug === slug)

  const handleBackToEvents = () => {
    navigate("/")
    
    setTimeout(() => {
      const eventsSection = document.getElementById("events")
      if (eventsSection) {
        eventsSection.scrollIntoView({ 
          behavior: "smooth",
          block: "start"
        })
      }
    }, 100)
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold text-[#00F0FF] mb-4 neon-text">Event Not Found</h1>
          <Link to="/" className="text-[#FCEE09] font-mono hover:underline neon-text-yellow">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  const categoryColors: Record<string, string> = {
    CTF: "hsl(var(--cyber-cyan))",
    Techathon: "hsl(var(--cyber-pink))",
    Hackathon: "hsl(var(--cyber-yellow))",
  }

  const categoryColor = categoryColors[event.category] || "hsl(var(--cyber-cyan))"

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 cyber-grid opacity-20" />
      <div className="scan-line absolute inset-0 pointer-events-none" />
      
      {/* Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80 z-0" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <button 
          onClick={handleBackToEvents}
          className="inline-flex items-center gap-2 text-[#00F0FF] font-mono mb-8 hover:underline transition-colors neon-text group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Events
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <div>
              {/* Category Badge */}
              <div className="flex justify-start mb-6">
                <div
                  className="inline-block px-4 py-2 font-mono text-sm font-bold border-2 bg-black/70 backdrop-blur-sm rounded-sm"
                  style={{
                    color: categoryColor,
                    borderColor: categoryColor,
                    boxShadow: `0 0 15px ${categoryColor}`,
                  }}
                >
                  {event.category.toUpperCase()}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-6xl font-bold font-mono text-[#00F0FF] mb-6 neon-text">
                {event.title}
              </h1>
              
              {/* Description */}
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {event.description}
              </p>

              {/* Prize Pool */}
              <div className="flex items-center gap-3 mb-8">
                <Trophy className="w-8 h-8 text-[#00FFFF]" />
                <span className="text-3xl font-bold text-[#00FFFF] font-mono neon-text">
                  {event.prizepool} Prize Pool
                </span>
              </div>

              {/* Registration Button */}
              {event.registration_link && (
                <motion.a
                  href={event.registration_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#00FF94] text-black font-mono font-bold text-lg hover:shadow-lg hover:shadow-[#00F0FF]/30 transition-all duration-300"
                >
                  Register Now
                  <ExternalLink className="w-5 h-5" />
                </motion.a>
              )}
            </div>

            {/* Event Image */}
            {event.image_url && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative border-2 border-[#00FFFF] p-4 bg-black/50 backdrop-blur-sm">
                  <img 
                    src={event.image_url} 
                    alt={event.title}
                    className="w-full h-64 object-contain relative z-10"
                  />
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-[#00FFFF] opacity-20 blur-xl -z-0" />
                </div>
              </motion.div>
            )}
          </div>

          {/* Details Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/30 p-6 hover:border-[#00FFFF] transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-6 h-6 text-[#00FFFF]" />
                <h3 className="text-xl font-mono text-[#00FFFF]">Date</h3>
              </div>
              <p className="text-gray-300 font-mono text-lg">{event.date}</p>
            </div>

            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FF1493]/30 p-6 hover:border-[#FF1493] transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-6 h-6 text-[#FF1493]" />
                <h3 className="text-xl font-mono text-[#FF1493]">Time</h3>
              </div>
              <p className="text-gray-300 font-mono text-lg">{event.time}</p>
            </div>

            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/30 p-6 hover:border-[#FFD700] transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="w-6 h-6 text-[#FFD700]" />
                <h3 className="text-xl font-mono text-[#FFD700]">Location</h3>
              </div>
              <p className="text-gray-300 font-mono text-lg">{event.location}</p>
            </div>
          </motion.div>

          {/* Additional Content Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/20 p-8"
          >
            <h2 className="text-3xl font-mono text-[#00FFFF] mb-6 neon-text">Event Highlights</h2>
            <div className="grid md:grid-cols-2 gap-6 text-gray-300">
              <div>
                <h3 className="text-xl font-mono text-[#FF1493] mb-3">What to Expect</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Hands-on workshops and sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Networking with industry experts
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Real-world problem solving
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-mono text-[#FFD700] mb-3">Participation Benefits</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#FF1493] rounded-full" />
                    Certificate of participation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#FF1493] rounded-full" />
                    Chance to win exciting prizes
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#FF1493] rounded-full" />
                    Build your professional portfolio
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}