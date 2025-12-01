import { motion } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, Calendar, Clock, MapPin, Trophy, ExternalLink, Cpu, Wifi, Download, Users, Mail, Phone, Database, Code, FileText, Video } from "lucide-react"

const IOTrix = () => {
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
                src="/iotrix_bg.webp" 
                alt="IOTrix background"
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
              whileHover={{ 
                scale: 1.15,
                rotate: 5
              }}
            >
              <img 
                src="/iotrix.webp" 
                alt="IOTrix logo"
                className="w-full h-full object-contain transition-all duration-500 group-hover:brightness-125 group-hover:contrast-110"
                style={{
                  filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.7))'
                }}
              />
              {/* Strong glow effect */}
              <div 
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-40 blur-xl transition-all duration-500 -z-10"
                style={{
                  backgroundColor: 'hsl(var(--cyber-pink))',
                }}
              />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center p-6 lg:p-8">
              {/* Category Badge */}
              <div className="flex justify-start mb-4 lg:mb-6">
                <div className="inline-block px-3 py-1 lg:px-4 lg:py-2 font-mono text-xs lg:text-sm font-bold border-2 bg-black/70 backdrop-blur-sm rounded-sm text-[hsl(var(--cyber-pink))] border-[hsl(var(--cyber-pink))] shadow-[0_0_15px_hsl(var(--cyber-pink))]">
                  TECHATHON
                </div>
              </div>

              {/* Title */}
              <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold font-mono text-[#00F0FF] mb-3 lg:mb-4 neon-text">
                IOTrix
              </div>
              
              {/* Tagline */}
              <p className="text-lg sm:text-xl lg:text-xl font-mono text-[#FFD700] mb-3 lg:mb-6 neon-text-yellow">
                Decode the Matrix, Recode the World
              </p>

              {/* Theme */}
              <p className="text-base sm:text-lg lg:text-lg font-mono text-[hsl(var(--cyber-pink))] mb-4 lg:mb-6 neon-text-pink">
                Matrix × Industry: From Embedded to Cloud — Build · Pitch · Ship
              </p>
              
              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 lg:mb-8">
                A national level IoT hackathon that challenges participants to build innovative hardware-software automation systems. For the first time in Bangladesh, featuring a Shark Tank-style onsite final where teams build and pitch practical IoT solutions to industry experts.
              </p>

              {/* Prize Pool */}
              <div className="flex items-center gap-3 mb-6 lg:mb-8">
                <Trophy className="w-6 h-6 lg:w-8 lg:h-8 text-[#00FFFF]" />
                <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#00FFFF] font-mono neon-text">
                  120k Prize Pool
                </span>
              </div>

              {/* Buttons Container */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Registration Button */}
                {/* <motion.a
                  href="https://forms.gle/4x5fFzhMa4p2Lwv66"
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
                  href="https://drive.google.com/drive/folders/1qfs6N16-NoAU1zTpHQ3-QoXE-Xm80s4u?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 border-2 border-[hsl(var(--cyber-pink))] text-[hsl(var(--cyber-pink))] font-mono font-bold hover:bg-[hsl(var(--cyber-pink))] hover:text-black transition-all duration-300 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Rulebook
                </motion.a>
              </div>
            </div>
          </div>

          {/* Competition Structure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-pink))]/20 p-8 mb-12"
          >
            <h2 className="text-3xl font-mono text-[hsl(var(--cyber-pink))] mb-6 neon-text-pink">Competition Structure</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 border border-[#00FFFF]/30 rounded-lg">
                <div className="text-4xl font-mono text-[#00FFFF] mb-2">Phase 1</div>
                <h3 className="text-xl font-mono text-[#00FFFF] mb-4">Online Preliminary Round</h3>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-5 h-5 text-[#00FFFF]" />
                    <span>Nov 13-15, 2025</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-5 h-5 text-[hsl(var(--cyber-pink))]" />
                    <span>72-hour Challenge</span>
                  </div>
                  <p className="text-sm mt-4">Remote hardware-software integration challenge</p>
                </div>
              </div>
              
              <div className="text-center p-6 border border-[#FFD700]/30 rounded-lg bg-[#FFD700]/10">
                <div className="text-4xl font-mono text-[#FFD700] mb-2">Phase 2</div>
                <h3 className="text-xl font-mono text-[#FFD700] mb-4">Onsite Final at CUET</h3>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-5 h-5 text-[#FFD700]" />
                    <span>Nov 21, 2025</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-5 h-5 text-[#FFD700]" />
                    <span>CUET Premises</span>
                  </div>
                  <p className="text-sm mt-4">Shark Tank-style build and pitch to industry experts</p>
                </div>
              </div>
            </div>
            <p className="text-gray-300 italic text-center mb-6 text-center p-4 rounded-lg bg-black/30 neon-text-yellow">
            <strong>A pre-competition workshop (around 12 November 2025, date TBA) will be held regarding the competition</strong>
          </p>
          </motion.div>

          {/* Prize Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/20 p-8 mb-12"
          >
            <h2 className="text-3xl font-mono text-[#FFD700] mb-6 neon-text-yellow">Prize Breakdown</h2>
            <div className="grid md:grid-cols-3 gap-6 text-gray-300">
              <div className="text-center p-6 border border-[#FFD700]/30 rounded-lg">
                <Trophy className="w-12 h-12 text-[#FFD700] mx-auto mb-4" />
                <h3 className="text-2xl font-mono text-[#FFD700]">Champion</h3>
                <p className="text-3xl font-bold text-white mt-2">50,000 Tk</p>
              </div>
              <div className="text-center p-6 border border-[#C0C0C0]/30 rounded-lg">
                <Trophy className="w-12 h-12 text-[#C0C0C0] mx-auto mb-4" />
                <h3 className="text-2xl font-mono text-[#C0C0C0]">1st Runner-up</h3>
                <p className="text-3xl font-bold text-white mt-2">40,000 Tk</p>
              </div>
              <div className="text-center p-6 border border-[#CD7F32]/30 rounded-lg">
                <Trophy className="w-12 h-12 text-[#CD7F32] mx-auto mb-4" />
                <h3 className="text-2xl font-mono text-[#CD7F32]">2nd Runner-up</h3>
                <p className="text-3xl font-bold text-white mt-2">30,000 Tk</p>
              </div>
            </div>
          </motion.div>

          {/* Eligibility & Team Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="grid md:grid-cols-2 gap-8 mb-12"
          >
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/20 p-6">
              <h3 className="text-2xl font-mono text-[#00FFFF] mb-4 flex items-center gap-2">
                <Users className="w-6 h-6" />
                Eligibility
              </h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  Open to all university students
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  Recent graduates (HSC 19 & 20 batch)
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  Cross-institutional teams allowed
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  1-3 members per team (3 recommended)
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                  Designated team leader required
                </div>
              </div>
            </div>

            <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-pink))]/20 p-6">
              <h3 className="text-2xl font-mono text-[hsl(var(--cyber-pink))] mb-6 neon-text-pink">Team Roles</h3>
              <div className="space-y-4 text-gray-300">
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-[hsl(var(--cyber-pink))] rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-[#00FFFF] block mb-1">Hardware Specialist:</span>
                    <span className="text-sm">Circuit design, Microcontroller programming, Simulation. (Raspberry Pi is not included as part of micro-computer)</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-[hsl(var(--cyber-pink))] rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-[#00FFFF] block mb-1">Software Developer:</span>
                    <span className="text-sm">Backend logic, Frontend, Data visualization, ML skills</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-[hsl(var(--cyber-pink))] rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-[#00FFFF] block mb-1">Documentation & Presenter:</span>
                    <span className="text-sm">Technical writing</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Technical Requirements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-mono text-[#00FFFF] mb-8 neon-text">Technical Requirements</h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/30 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Cpu className="w-6 h-6 text-[#00FFFF]" />
                  <h3 className="text-xl font-mono text-[#00FFFF]">Hardware Implementation</h3>
                </div>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Basic Electronics Knowledge
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Microcontroller Programming
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Circuit Simulation (Tinkercad/Proteus)
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Sensor Fusion & Interfacing
                  </div>
                </div>
              </div>

              <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-pink))]/30 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Code className="w-6 h-6 text-[hsl(var(--cyber-pink))]" />
                  <h3 className="text-xl font-mono text-[hsl(var(--cyber-pink))]">Software Development</h3>
                </div>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                    Backend Development (Python/Node.js/Go)
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                    Database Management (RAW SQL, NoSQL)
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                    REST API Development
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                    Basic ML Skills
                  </div>
                </div>
              </div>

              <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/30 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <FileText className="w-6 h-6 text-[#FFD700]" />
                  <h3 className="text-xl font-mono text-[#FFD700]">Documentation</h3>
                </div>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#FFD700] rounded-full" />
                    Technical Documentation
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#FFD700] rounded-full" />
                    Circuit Diagrams
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#FFD700] rounded-full" />
                    System Architecture
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#FFD700] rounded-full" />
                    Pitch Preparation
                  </div>
                </div>
              </div>
            </div>

            {/* Bonus Skills */}
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/20 p-6">
              <h3 className="text-2xl font-mono text-[#00FFFF] mb-4">Bonus Skills (Competitive Edge)</h3>
              <div className="grid md:grid-cols-2 gap-4 text-gray-300">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                  Wireless Communication (Bluetooth/Wi-Fi)
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                  Data Analytics & Reporting
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                  Machine Learning Applications
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                  Cloud Platform Integration
                </div>
              </div>
            </div>
          </motion.div>

          {/* Phase 1 Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/30 p-8 mb-8"
          >
            <h2 className="text-3xl font-mono text-[#00FFFF] mb-6 neon-text">Phase 1: Online Preliminary</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div>
                <h3 className="text-xl font-mono text-[hsl(var(--cyber-pink))] mb-4">Timeline</h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#00FFFF]" />
                    <div>
                      <strong>Case Release:</strong> Nov 12, 2025 (11:59 PM)
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[hsl(var(--cyber-pink))]" />
                    <div>
                      <strong>Submission Deadline:</strong> Nov 15, 2025 (11:59 PM)
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#FFD700]" />
                    <div>
                      <strong>Results:</strong> Nov 16, 2025 (8:30 PM)
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-mono text-[#FFD700] mb-4">Requirements</h3>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#00FFFF]" />
                    Hardware: Breadboard prototype or circuit simulation
                  </div>
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-[hsl(var(--cyber-pink))]" />
                    Software: SQL/NoSQL database + optional Webapp UI
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#FFD700]" />
                    Documentation: PDF report with design details
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-[#00FFFF]" />
                    Video: 5-minute screen recording with voice
                  </div>
                </div>
              </div>
            </div>

            {/* Judging Criteria */}
            <div className="mb-6">
              <h3 className="text-2xl font-mono text-[#FFD700] text-center mb-4">Judging Criteria (Phase 1)</h3>
              <p className="text-gray-300 italic mb-6 text-center p-4 rounded-lg bg-black/30">
                <strong>(These criteria will vary based on the given problem set)</strong>
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-300">
                <div className="text-center p-4 border border-[#00FFFF]/30 rounded-lg">
                  <div className="text-2xl font-bold text-[#00FFFF]">30%</div>
                  <div>Hardware Simulation Functionality</div>
                </div>
                <div className="text-center p-4 border border-[hsl(var(--cyber-pink))]/30 rounded-lg">
                  <div className="text-2xl font-bold text-[hsl(var(--cyber-pink))]">20%</div>
                  <div>Database Design</div>
                </div>
                <div className="text-center p-4 border border-[#FFD700]/30 rounded-lg">
                  <div className="text-2xl font-bold text-[#FFD700]">20%</div>
                  <div>Web Dashboard & Data Visualization</div>
                </div>
                <div className="text-center p-4 border border-[#00FFFF]/30 rounded-lg">
                  <div className="text-2xl font-bold text-[#00FFFF]">15%</div>
                  <div>Documentation & Video</div>
                </div>
                <div className="text-center p-4 border border-[hsl(var(--cyber-pink))]/30 rounded-lg">
                  <div className="text-2xl font-bold text-[hsl(var(--cyber-pink))]">15%</div>
                  <div>Innovation</div>
                </div>
              </div>
            </div>

            {/* Buttons Container */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Registration Button */}
                {/* <motion.a
                  href="https://forms.gle/4x5fFzhMa4p2Lwv66"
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
                  href="https://drive.google.com/drive/folders/1qfs6N16-NoAU1zTpHQ3-QoXE-Xm80s4u?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 border-2 border-[hsl(var(--cyber-pink))] text-[hsl(var(--cyber-pink))] font-mono font-bold hover:bg-[hsl(var(--cyber-pink))] hover:text-black transition-all duration-300 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Rulebook
                </motion.a>
              </div>
          </motion.div>

          {/* Phase 2 Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/30 p-8 mb-8"
          >
            <h2 className="text-3xl font-mono text-[#FFD700] mb-6 neon-text-yellow">Phase 2: Onsite Final</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div>
                <h3 className="text-xl font-mono text-[#00FFFF] mb-4">System Development</h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Design and build IoT prototype from scratch
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Full hardware + software integration
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Cloud platforms, dashboards, or mobile applications
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFFF] rounded-full" />
                    Organizer-provided hardware kits only
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-mono text-[hsl(var(--cyber-pink))] mb-4">Pitching & Presentations</h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                    A complete Presentation of the Design Philosophy
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                    Shark Tank-style pitch to industry experts
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                    Demonstrate innovation and scalability
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                    Prototype to industrial production path
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                    Feasibility and competitive advantage
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button className="px-6 py-3 bg-[hsl(var(--cyber-pink))] text-white font-mono font-bold transition-colors">
                For Phase 1 Qualified Contestants
              </button>
            </div>
          </motion.div>

          {/* Registration & Policies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="grid md:grid-cols-2 gap-8 mb-12"
          >
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/20 p-6">
              <h3 className="text-2xl font-mono text-[#00FFFF] mb-4">Registration Deadlines</h3>
              <div className="space-y-4 text-gray-300">
                <div className="p-3 border border-[#00FFFF]/30 rounded">
                  <div className="font-mono text-[#00FFFF]">Phase 1 Registration</div>
                  <div className="text-sm">Deadline: November 5, 2025 (7:00 PM)</div>
                  <div className="text-[#FFD700] font-bold">Fee: 200 BDT/team</div>
                </div>
                <div className="p-3 border border-[#FFD700]/30 rounded">
                  <div className="font-mono text-[#FFD700]">Phase 2 Registration</div>
                  <div className="text-sm">Deadline: November 17, 2025 (for qualified teams)</div>
                  <div className="text-[#FFD700] font-bold">Fee: 3,000 BDT/team</div>
                </div>
              </div>
            </div>

            <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-pink))]/20 p-6">
              <h3 className="text-2xl font-mono text-[hsl(var(--cyber-pink))] mb-4">Key Policies</h3>
              <div className="space-y-2 text-gray-300 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                  Phase 2: Organizer-provided hardware kits only
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                  Projects must be original work during competition
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                  Teams retain Intellectual Property rights
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                  Follow lab safety and ESD guidelines
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-pink))] rounded-full" />
                  No external components in Phase 2
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/20 p-8 text-center"
          >
            <h2 className="text-3xl font-mono text-[#FFD700] mb-6 neon-text-yellow">Contact Information</h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <h4 className="text-xl font-mono text-[#00FFFF] mb-2">Muhammad Junayed</h4>
                <p className="text-gray-300 mb-1">Event Lead</p>
                <a href="tel:0187620119" className="text-[hsl(var(--cyber-pink))] hover:underline flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  01876220119
                </a>
              </div>
              
              <div className="text-center">
                <h4 className="text-xl font-mono text-[#00FFFF] mb-2">Md. Shahriar Kibria Jawwad</h4>
                <p className="text-gray-300 mb-1">Event Manager</p>
                <a href="tel:01756902939" className="text-[hsl(var(--cyber-pink))] hover:underline flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  01756902939
                </a>
              </div>
              
              <div className="text-center">
                <h4 className="text-xl font-mono text-[#00FFFF] mb-2">Tahmid Fuad Khan</h4>
                <p className="text-gray-300 mb-1">Convenor</p>
                <a href="tel:01815681428" className="text-[hsl(var(--cyber-pink))] hover:underline flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  01815681428
                </a>
              </div>
            </div>

            <div className="text-center">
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

export default IOTrix