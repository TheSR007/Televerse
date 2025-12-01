import { motion } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, Calendar, Clock, MapPin, Mail, Phone, Trophy, ExternalLink, Users, Code, Server, Download } from "lucide-react"

const APIAvengers = () => {
  const navigate = useNavigate()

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
    }, 300)
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 cyber-grid opacity-20" />
      <div className="scan-line absolute inset-0 pointer-events-none" />
      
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
          <div className="relative rounded-lg lg:rounded-none overflow-hidden group mb-8 lg:mb-12">
            {/* Background Image with Gradient Overlay */}
            <div className="absolute inset-0 overflow-hidden">
              <img 
                src="/api_avengers_bg.webp" 
                alt="API Avengers background"
                className="w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div 
                className="absolute inset-0"
                style={{
                  background: `
                    linear-gradient(
                      to right,
                      rgba(0, 0, 0, 0.85) 0%,
                      rgba(0, 0, 0, 0.7) 50%,
                      rgba(0, 0, 0, 0.4) 100%
                    )
                  `
                }}
              />
            </div>

            {/* Event Logo in Corner */}
            <motion.div 
              className="absolute top-4 right-4 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 z-10 opacity-80 group-hover:opacity-100 transition-all duration-300"
            >
              <img 
                src="/api_avengers.webp" 
                alt="API Avengers logo"
                className="w-full h-full object-contain transition-all duration-500 group-hover:brightness-125 group-hover:contrast-110"
                style={{
                  filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.7))'
                }}
              />
              {/* Strong glow effect */}
              <div 
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-40 blur-xl transition-all duration-500 -z-10"
                style={{
                  backgroundColor: 'hsl(var(--cyber-yellow))',
                }}
              />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center p-6 lg:p-8">
              {/* Category Badge */}
              <div className="flex justify-start mb-4 lg:mb-6">
                <div className="inline-block px-3 py-1 lg:px-4 lg:py-2 font-mono text-xs lg:text-sm font-bold border-2 bg-black/70 backdrop-blur-sm rounded-sm text-[hsl(var(--cyber-yellow))] border-[hsl(var(--cyber-yellow))] shadow-[0_0_15px_hsl(var(--cyber-yellow))]">
                  HACKATHON
                </div>
              </div>

              {/* Title */}
              <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold font-mono text-[#00F0FF] mb-3 lg:mb-4 neon-text">
                API Avengers
              </div>
              
              {/* Tagline */}
              <p className="text-lg sm:text-xl lg:text-xl font-mono text-[hsl(var(--cyber-yellow))] mb-3 lg:mb-6 neon-text-pink">
                Assemble your services. Save the system.
              </p>
              
              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 lg:mb-8">
                A Microservice Hackathon where developers, designers, and engineers collaborate to build 
                end-to-end web applications using microservices architecture. Focus on containerization, 
                orchestration, CI/CD pipeline setup, and production-ready delivery.
              </p>

              {/* Prize Pool */}
              <div className="flex items-center gap-3 mb-6 lg:mb-8">
                <Trophy className="w-6 h-6 lg:w-8 lg:h-8 text-[#00FFFF]" />
                <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#00FFFF] font-mono neon-text">
                  70k+ Prize Pool
                </span>
              </div>

              {/* Buttons Container */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Registration Button */}
                {/* <motion.a
                  href="https://forms.gle/hRhseLD6EE17jBRW7"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00F0FF] to-[#00FF94] text-black font-mono font-bold hover:shadow-md hover:shadow-[#00F0FF]/20 transition-all duration-300 justify-center rounded-sm"
                >
                  Register Now
                  <ExternalLink className="w-4 h-4" />
                </motion.a> */}
                <motion.button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-400 to-gray-500 text-gray-700 font-mono font-bold justify-center rounded-sm opacity-60 cursor-not-allowed select-none"
                >
                  Registration Closed
                  <ExternalLink className="w-4 h-4 opacity-60" />
                </motion.button>
                
                {/* RuleBook Button */}
                <motion.a
                  href="https://drive.google.com/uc?export=download&id=1Ksjwd75sfpywHSLvua2ojJ3EQlQiOfKt"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 border-2 border-[hsl(var(--cyber-yellow))] text-[hsl(var(--cyber-yellow))] font-mono font-bold hover:bg-[hsl(var(--cyber-yellow))] hover:text-black transition-all duration-300 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Rulebook
                </motion.a>
              </div>
            </div>
          </div>

          {/* Schedule Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-pink))]/20 p-8 mb-12"
          >
            <h2 className="text-3xl font-mono text-[hsl(var(--cyber-yellow))] mb-6 neon-text-pink">Competition Structure</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Workshop */}
              {/* <div className="text-center p-6 border border-[#00FFFF]/30 rounded-lg">
                <div className="text-4xl font-mono text-[#00FFFF] mb-2">WORKSHOP</div>
                <h3 className="text-xl font-mono text-[#00FFFF] mb-4">Containerization & CI/CD</h3>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-5 h-5 text-[#00FFFF]" />
                    <span>Nov 6, 2025</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-5 h-5 text-[hsl(var(--cyber-pink))]" />
                    <span>8:00 - 9:00 PM</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-5 h-5 text-[#00FFFF]" />
                    <span>Online</span>
                  </div>
                  <p className="text-sm mt-4">Learn about Docker, Kubernetes, and pipeline setup</p>
                  <div className="text-[hsl(var(--cyber-yellow))] text-sm font-mono">Free</div>
                </div>
              </div> */}
              
              {/* Phase 1 */}
              <div className="text-center p-6 border border-[#00FFFF]/30 rounded-lg">
                <div className="text-4xl font-mono text-[#00FFFF] mb-2">PHASE 1</div>
                <h3 className="text-xl font-mono text-[#FFD700] mb-4">Preliminary Round</h3>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-5 h-5 text-[#00FFFF]" />
                    <span>Nov 13, 2025</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-5 h-5 text-[hsl(var(--cyber-pink))]" />
                    <span>9:00 - 12:00 PM</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-5 h-5 text-[#00FFFF]" />
                    <span>Online</span>
                  </div>
                  <p className="text-sm mt-4">Screening test including MCQs and problem-solving tasks related to software development and system design</p>
                  <div className="text-[hsl(var(--cyber-yellow))] text-sm font-mono">200 BDT/Team</div>
                </div>
              </div>

              {/* Phase 2 */}
              <div className="text-center p-6 border border-[#FFD700]/30 rounded-lg bg-[#FFD700]/10">
                <div className="text-4xl font-mono text-[#FFD700] mb-2">Phase 2</div>
                <h3 className="text-xl font-mono text-[#FFD700] mb-4">Final Round</h3>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-5 h-5 text-[#FFD700]" />
                    <span>Nov 21, 2025</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-5 h-5 text-[hsl(var(--cyber-pink))]" />
                    <span>9:00 - 7:00 PM</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-5 h-5 text-[#FFD700]" />
                    <span>CUET Premises</span>
                  </div>
                  <p className="text-sm mt-4">8-hour hands-on hackathon followed by team presentations before the judging panel</p>
                  <div className="text-[hsl(var(--cyber-yellow))] text-sm font-mono">2000 BDT/Team</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Prize Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-yellow))]/20 p-8 mb-12"
          >
            <h2 className="text-3xl font-mono text-[hsl(var(--cyber-yellow))] mb-6 neon-text-yellow">Prize Breakdown (Total: 70,000+ Tk)</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-300">
              <div className="text-center p-4 border border-[hsl(var(--cyber-yellow))]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[hsl(var(--cyber-yellow))] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[hsl(var(--cyber-yellow))]">Champion</h3>
                <p className="text-2xl font-bold text-white">35,000 Tk</p>
              </div>
              <div className="text-center p-4 border border-[#C0C0C0]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[#C0C0C0] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[#C0C0C0]">1st Runner-up</h3>
                <p className="text-2xl font-bold text-white">25,000 Tk</p>
              </div>
              <div className="text-center p-4 border border-[#CD7F32]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[#CD7F32] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[#CD7F32]">2nd Runner-up</h3>
                <p className="text-2xl font-bold text-white">12,000 Tk</p>
              </div>
              <div className="text-center p-4 border border-[hsl(var(--cyber-cyan))]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[hsl(var(--cyber-cyan))] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[hsl(var(--cyber-cyan))]">CUET Rising Team</h3>
                <p className="text-2xl font-bold text-white">TBA</p>
              </div>
            </div>
          </motion.div>

          {/* Competition Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="grid md:grid-cols-2 gap-8 mb-12"
          >
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/20 p-6">
              <h3 className="text-2xl font-mono text-[#00FFFF] mb-4 flex items-center gap-2">
                <Users className="w-6 h-6" />
                Team Requirements
              </h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  Team size: 1-3 members
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  Cross-university teams allowed
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  Must be physically present for finals
                </div>
                {/* <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  New GitHub repository created onsite
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  No pre-developed code allowed
                </div> */}
              </div>
            </div>

            <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-yellow))]/20 p-6">
              <h3 className="text-2xl font-mono text-[hsl(var(--cyber-yellow))] mb-4 flex items-center gap-2">
                <Server className="w-6 h-6" />
                Technical Stack
              </h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                  Microservices Architecture
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                  Docker Containerization
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                  CI/CD Pipeline Setup
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                  API Development
                </div>
                {/* <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                  Production Deployment
                </div> */}
              </div>
            </div>
          </motion.div>

          {/* Example Challenge */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-yellow))]/20 p-8 mb-8"
          >
            <h2 className="text-3xl font-mono text-[hsl(var(--cyber-yellow))] mb-6 neon-text-yellow">Example Challenge: E-Commerce Platform</h2>
            <p className="text-gray-300 mb-6">
              Develop an e-commerce platform for local businesses with modular microservices architecture. 
              The system should be reliable, scalable, and easy to maintain with features like product catalog, 
              cart service, order management, user management, and notification services.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 text-gray-300">
              <div>
                <h4 className="text-xl font-mono text-[#00FFFF] mb-3">Required Features</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Product catalog with search and filter
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Shopping cart functionality
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Order management system
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    User authentication and profiles
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-mono text-[hsl(var(--cyber-yellow))] mb-3">Technical Requirements</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                    Docker containerization
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                    CI/CD pipeline setup
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                    Unit testing implementation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                    Monitoring and logging
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <button className="px-6 py-3 border-2 border-[hsl(var(--cyber-yellow))] text-[hsl(var(--cyber-yellow))] font-mono font-bold hover:bg-[hsl(var(--cyber-yellow))] hover:text-black transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Complete Rulebook
              </button>
            </div>
          </motion.div> */}

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/20 p-8 text-center mb-12"
          >
            <h2 className="text-3xl font-mono text-[#FFD700] mb-6 neon-text-yellow">Contact Information</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="text-center">
                <h4 className="text-xl font-mono text-[#00FFFF] mb-2">Ridwan Mahmoud</h4>
                <p className="text-gray-300 mb-1">Event Lead</p>
                <a href="tel:01537345408" className="text-[hsl(var(--cyber-pink))] hover:underline flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  01537345408
                </a>
              </div>
              
              <div className="text-center">
                <h4 className="text-xl font-mono text-[#00FFFF] mb-2">Farhan Tanvir</h4>
                <p className="text-gray-300 mb-1">Event Manager</p>
                <a href="tel:015373384030" className="text-[hsl(var(--cyber-pink))] hover:underline flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  015373384030
                </a>
              </div>
            </div>

            <div className="text-center mb-4">
              <a href="mailto:eteteleverse@gmail.com" className="text-[#00FFFF] hover:underline flex items-center justify-center gap-2 text-lg">
                <Mail className="w-5 h-5" />
                eteteleverse@gmail.com
              </a>
            </div>

            <div className="mt-6 pt-6 border-t border-[#FFD700]/30">
              <p className="text-gray-300">Organized by Department of Electronics and Telecommunication Engineering</p>
              <p className="text-[#00FFFF] font-mono">Chittagong University of Engineering and Technology</p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  )
}

export default APIAvengers