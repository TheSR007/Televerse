"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Calendar, Clock, MapPin, Users, Mail } from "lucide-react"
import { useState } from "react"
import type { Event } from "@/lib/types"

interface EventModalProps {
  event: Event
  isOpen: boolean
  onClose: () => void
}

export function EventModal({ event, isOpen, onClose }: EventModalProps) {
  const [isRegistering, setIsRegistering] = useState(false)
  const [registrationData, setRegistrationData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    year: ""
  })

  const categoryColors: Record<string, string> = {
    Workshop: "#00FFFF",
    Conference: "#FF1493",
    Hackathon: "#FFD700",
    Talk: "#00FF00",
  }

  const categoryColor = categoryColors[event.category] || "#00FFFF"

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle registration logic here
    console.log("Registration data:", registrationData)
    setIsRegistering(false)
    // You can add API call here
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-500 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            {/* Background Effects */}
            <div className="absolute inset-0 opacity-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: "50px 50px",
                }}
              />
            </div>

            <div className="relative z-10">
              {/* Header */}
              <div className="p-8 border-b border-cyan-500/30">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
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
                    <h1 className="text-3xl md:text-4xl font-bold text-cyan-400 font-mono mb-4">
                      {event.title}
                    </h1>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                  
                  {event.image_url && (
                    <div className="flex-shrink-0 w-full md:w-64 h-48 bg-gray-800 rounded-lg overflow-hidden border border-cyan-500/30">
                      <img
                        src={event.image_url}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Event Details */}
              <div className="p-8 border-b border-cyan-500/30">
                <h2 className="text-2xl font-bold text-cyan-400 font-mono mb-6">
                  EVENT DETAILS
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-cyan-400" />
                      <div>
                        <div className="text-gray-400 text-sm">Date</div>
                        <div className="text-white font-mono">{event.date}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-pink-500" />
                      <div>
                        <div className="text-gray-400 text-sm">Time</div>
                        <div className="text-white font-mono">{event.time}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-yellow-400" />
                      <div>
                        <div className="text-gray-400 text-sm">Location</div>
                        <div className="text-white font-mono">{event.location}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {event.max_participants && (
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-green-400" />
                        <div>
                          <div className="text-gray-400 text-sm">Capacity</div>
                          <div className="text-white font-mono">{event.max_participants} participants</div>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-cyan-400" />
                      <div>
                        <div className="text-gray-400 text-sm">Registration</div>
                        <div className="text-white font-mono">Open</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-8">
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    onClick={() => setIsRegistering(true)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 cyber-button px-8 py-4 bg-cyan-500 text-black font-cyber text-lg border-cyan-500 hover:bg-cyan-400 transition-colors"
                  >
                    REGISTER NOW
                  </motion.button>
                  
                  <motion.button
                    onClick={onClose}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-8 py-4 bg-transparent text-cyan-400 font-cyber text-lg border-2 border-cyan-500 hover:bg-cyan-500/10 transition-colors"
                  >
                    CLOSE
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Registration Form Modal */}
            <AnimatePresence>
              {isRegistering && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="bg-gray-900 border-2 border-cyan-500 rounded-xl p-6 max-w-md w-full"
                  >
                    <h3 className="text-2xl font-bold text-cyan-400 font-mono mb-4">
                      Register for {event.title}
                    </h3>
                    
                    <form onSubmit={handleRegister} className="space-y-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={registrationData.name}
                        onChange={(e) => setRegistrationData(prev => ({...prev, name: e.target.value}))}
                        className="w-full p-3 bg-black border border-cyan-500/30 rounded text-white placeholder-gray-400"
                        required
                      />
                      
                      <input
                        type="email"
                        placeholder="Email"
                        value={registrationData.email}
                        onChange={(e) => setRegistrationData(prev => ({...prev, email: e.target.value}))}
                        className="w-full p-3 bg-black border border-cyan-500/30 rounded text-white placeholder-gray-400"
                        required
                      />
                      
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={registrationData.phone}
                        onChange={(e) => setRegistrationData(prev => ({...prev, phone: e.target.value}))}
                        className="w-full p-3 bg-black border border-cyan-500/30 rounded text-white placeholder-gray-400"
                        required
                      />
                      
                      <input
                        type="text"
                        placeholder="College/University"
                        value={registrationData.college}
                        onChange={(e) => setRegistrationData(prev => ({...prev, college: e.target.value}))}
                        className="w-full p-3 bg-black border border-cyan-500/30 rounded text-white placeholder-gray-400"
                        required
                      />
                      
                      <input
                        type="text"
                        placeholder="Year of Study"
                        value={registrationData.year}
                        onChange={(e) => setRegistrationData(prev => ({...prev, year: e.target.value}))}
                        className="w-full p-3 bg-black border border-cyan-500/30 rounded text-white placeholder-gray-400"
                        required
                      />
                      
                      <div className="flex gap-4 pt-4">
                        <button
                          type="submit"
                          className="flex-1 cyber-button px-6 py-3 bg-cyan-500 text-black font-cyber hover:bg-cyan-400 transition-colors"
                        >
                          SUBMIT
                        </button>
                        
                        <button
                          type="button"
                          onClick={() => setIsRegistering(false)}
                          className="flex-1 px-6 py-3 bg-transparent text-cyan-400 font-cyber border-2 border-cyan-500 hover:bg-cyan-500/10 transition-colors"
                        >
                          CANCEL
                        </button>
                      </div>
                    </form>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}