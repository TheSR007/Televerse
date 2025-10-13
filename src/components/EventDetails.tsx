import { useParams, Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Calendar, Clock, MapPin, Users, ArrowLeft } from "lucide-react"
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
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-[#00F0FF] mb-4">Event Not Found</h1>
        <Link to="/" className="text-[#FCEE09] font-mono hover:underline">
          Back to Events
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <button 
        onClick={handleBackToEvents}
        className="inline-flex items-center gap-2 text-[#00F0FF] font-mono mb-6 hover:underline transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Events
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-mono text-[#00F0FF] mb-4">
          {event.title}
        </h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-gray-300 mb-6 text-lg">{event.description}</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-[#00FFFF]" />
                <span className="font-mono text-gray-300">{event.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#FF1493]" />
                <span className="font-mono text-gray-300">{event.time}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#FFD700]" />
                <span className="font-mono text-gray-300">{event.location}</span>
              </div>
              {event.max_participants && (
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-[#00FF00]" />
                  <span className="font-mono text-gray-300">Max Participants: {event.max_participants}</span>
                </div>
              )}
            </div>

            {/* Google Form Registration Button */}
            {event.registration_link && (
              <a
                href={event.registration_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 px-8 py-3 bg-[#00F0FF] text-black font-mono font-bold hover:bg-[#00FFFF] transition-colors"
              >
                Register Now
              </a>
            )}
          </div>

          {event.image_url && (
            <div>
              <img 
                src={event.image_url} 
                alt={event.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}