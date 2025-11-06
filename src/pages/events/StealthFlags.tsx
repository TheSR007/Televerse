import { motion } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, Calendar, Clock, MapPin, Mail, Trophy, ExternalLink, Shield, Lock, Key, Download } from "lucide-react"

const StealthFlags = () => {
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
                src="/stealth_flag_bg.webp" 
                alt="StealthFlags background"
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
                src="/stealth_flag.webp" 
                alt="StealthFlags logo"
                className="w-full h-full object-contain transition-all duration-500 group-hover:brightness-125 group-hover:contrast-110"
                style={{
                  filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.7))'
                }}
              />
              {/* Strong glow effect */}
              <div 
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-40 blur-xl transition-all duration-500 -z-10"
                style={{
                  backgroundColor: 'hsl(var(--cyber-cyan))',
                }}
              />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center p-6 lg:p-8">
              {/* Category Badge */}
              <div className="flex justify-start mb-4 lg:mb-6">
                <div className="inline-block px-3 py-1 lg:px-4 lg:py-2 font-mono text-xs lg:text-sm font-bold border-2 bg-black/70 backdrop-blur-sm rounded-sm text-[hsl(var(--cyber-cyan))] border-[hsl(var(--cyber-cyan))] shadow-[0_0_15px_hsl(var(--cyber-cyan))]">
                  CTF
                </div>
              </div>

              {/* Title */}
              <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold font-mono text-[#00F0FF] mb-3 lg:mb-4 neon-text">
                StealthFlags
              </div>
              
              {/* Tagline */}
              <p className="text-lg sm:text-xl lg:text-xl font-mono text-[hsl(var(--cyber-cyan))] mb-3 lg:mb-6 neon-text-pink">
                Hidden strings, Capture to win!
              </p>

              {/* Subtitle */}
              <p className="text-base sm:text-lg lg:text-lg font-mono text-[#FFD700] mb-4 lg:mb-6 neon-text-yellow">
                First ever CTF in the history of CUET
              </p>
              
              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 lg:mb-8">
                A dynamic Capture the Flag (CTF) competition designed to challenge and nurture the next generation 
                of cybersecurity talent. Features challenges in web exploitation, cryptography, reverse engineering, 
                forensics, binary exploitation, OSINT, and more.
              </p>

              {/* Prize Pool */}
              <div className="flex items-center gap-3 mb-6 lg:mb-8">
                <Trophy className="w-6 h-6 lg:w-8 lg:h-8 text-[hsl(var(--cyber-cyan))]" />
                <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-[hsl(var(--cyber-cyan))] font-mono neon-text">
                  95k+ Prize Pool
                </span>
              </div>

              {/* Buttons Container */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Registration Button */}
                <motion.a
                  href="https://forms.gle/JB899ot2wsMANyHQ7"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00F0FF] to-[#00FF94] text-black font-mono font-bold hover:shadow-md hover:shadow-[#00F0FF]/20 transition-all duration-300 justify-center rounded-sm"
                >
                  Register Now
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
                {/* <motion.button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-400 to-gray-500 text-gray-700 font-mono font-bold justify-center rounded-sm opacity-60 cursor-not-allowed select-none"
                >
                  Registration Closed
                  <ExternalLink className="w-4 h-4 opacity-60" />
                </motion.button> */}
                
                {/* RuleBook Button */}
                <motion.a
                  href="https://drive.google.com/file/d/1l1Wh1_1x2fTVlBMn24ArITx6-0inw8D1/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 border-2 border-[hsl(var(--cyber-cyan))] text-[hsl(var(--cyber-cyan))] font-mono font-bold hover:bg-[hsl(var(--cyber-cyan))] hover:text-black transition-all duration-300 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Rulebook
                </motion.a>
              </div>
            </div>
          </div>

          {/* Event Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-cyan))]/30 p-6 hover:border-[hsl(var(--cyber-cyan))] transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-6 h-6 text-[hsl(var(--cyber-cyan))]" />
                <h3 className="text-xl font-mono text-[hsl(var(--cyber-cyan))]">Date</h3>
              </div>
              <p className="text-gray-300 font-mono text-lg">November 14, 2025</p>
            </div>

            <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-cyan))]/30 p-6 hover:border-[hsl(var(--cyber-cyan))] transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-6 h-6 text-[hsl(var(--cyber-cyan))]" />
                <h3 className="text-xl font-mono text-[hsl(var(--cyber-cyan))]">Time</h3>
              </div>
              <p className="text-gray-300 font-mono text-lg">3:00 PM - 11:00 PM</p>
            </div>

            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/30 p-6 hover:border-[#FFD700] transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="w-6 h-6 text-[#FFD700]" />
                <h3 className="text-xl font-mono text-[#FFD700]">Platform</h3>
              </div>
              <p className="text-gray-300 font-mono text-lg">CTFd Platform</p>
            </div>
          </motion.div>

          {/* Prize Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/20 p-8 mb-12"
          >
            <h2 className="text-3xl font-mono text-[#FFD700] mb-6 neon-text-yellow">Prize Breakdown (Total: 95,000 Tk)</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-300">
              <div className="text-center p-4 border border-[#FFD700]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[#FFD700] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[#FFD700]">Flag Master</h3>
                <p className="text-2xl font-bold text-white">50,000 Tk</p>
              </div>
              <div className="text-center p-4 border border-[#C0C0C0]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[#C0C0C0] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[#C0C0C0]">Flag Slayer</h3>
                <p className="text-2xl font-bold text-white">30,000 Tk</p>
                <p className="text-sm text-gray-400">1st Runner-up</p>
              </div>
              <div className="text-center p-4 border border-[#CD7F32]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[#CD7F32] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[#CD7F32]">Flag Seeker</h3>
                <p className="text-2xl font-bold text-white">15,000 Tk</p>
                <p className="text-sm text-gray-400">2nd Runner-up</p>
              </div>
              <div className="text-center p-4 border border-[hsl(var(--cyber-cyan))]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[hsl(var(--cyber-cyan))] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[hsl(var(--cyber-cyan))]">Flag Hunter</h3>
                <p className="text-2xl font-bold text-white">TBA</p>
                <p className="text-sm text-gray-400">CUET Rising Award</p>
              </div>
            </div>
          </motion.div>

          {/* Challenge Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-mono text-[hsl(var(--cyber-cyan))] mb-8 neon-text">CTF Categories (in Pentesting Order)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {/* Information Gathering */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-cyan))]/30 p-4 hover:border-[hsl(var(--cyber-cyan))] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-6 h-6 text-[hsl(var(--cyber-cyan))]" />
                  <h3 className="text-lg font-mono text-[hsl(var(--cyber-cyan))]">Information Gathering</h3>
                </div>
                <p className="text-gray-300 text-sm">Collecting intelligence and reconnaissance data</p>
              </div>

              {/* Web Exploitation */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-cyan))]/30 p-4 hover:border-[hsl(var(--cyber-cyan))] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="w-6 h-6 text-[hsl(var(--cyber-cyan))]" />
                  <h3 className="text-lg font-mono text-[hsl(var(--cyber-cyan))]">Web Exploitation</h3>
                </div>
                <p className="text-gray-300 text-sm">Uncover and exploit vulnerabilities in web applications</p>
              </div>

              {/* Cryptography */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-cyan))]/30 p-4 hover:border-[hsl(var(--cyber-cyan))] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Lock className="w-6 h-6 text-[hsl(var(--cyber-cyan))]" />
                  <h3 className="text-lg font-mono text-[hsl(var(--cyber-cyan))]">Cryptography</h3>
                </div>
                <p className="text-gray-300 text-sm">Break ciphers and decode hidden messages</p>
              </div>

              {/* Steganography */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/30 p-4 hover:border-[#FFD700] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Download className="w-6 h-6 text-[#FFD700]" />
                  <h3 className="text-lg font-mono text-[#FFD700]">Steganography</h3>
                </div>
                <p className="text-gray-300 text-sm">Find hidden data in images and files</p>
              </div>

              {/* Reverse Engineering */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FF1493]/30 p-4 hover:border-[#FF1493] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Key className="w-6 h-6 text-[#FF1493]" />
                  <h3 className="text-lg font-mono text-[#FF1493]">Reverse Engineering</h3>
                </div>
                <p className="text-gray-300 text-sm">Analyze binaries and uncover their secrets</p>
              </div>

              {/* Binary Exploitation */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-cyan))]/30 p-4 hover:border-[hsl(var(--cyber-cyan))] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="w-6 h-6 text-[hsl(var(--cyber-cyan))]" />
                  <h3 className="text-lg font-mono text-[hsl(var(--cyber-cyan))]">Binary Exploitation</h3>
                </div>
                <p className="text-gray-300 text-sm">Exploit low-level program vulnerabilities</p>
              </div>

              {/* Forensics */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FF00]/30 p-4 hover:border-[#00FF00] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-6 h-6 text-[#00FF00]" />
                  <h3 className="text-lg font-mono text-[#00FF00]">Forensics</h3>
                </div>
                <p className="text-gray-300 text-sm">Investigate digital evidence and network traces</p>
              </div>

              {/* Malware Analysis */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/30 p-4 hover:border-[#FFD700] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Download className="w-6 h-6 text-[#FFD700]" />
                  <h3 className="text-lg font-mono text-[#FFD700]">Malware Analysis</h3>
                </div>
                <p className="text-gray-300 text-sm">Analyze and understand malicious software</p>
              </div>

              {/* AI/ML in Cybersecurity */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FF1493]/30 p-4 hover:border-[#FF1493] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Key className="w-6 h-6 text-[#FF1493]" />
                  <h3 className="text-lg font-mono text-[#FF1493]">AI/ML in Cybersecurity</h3>
                </div>
                <p className="text-gray-300 text-sm">Machine learning for security applications</p>
              </div>

              {/* And many more */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-cyan))]/30 p-4 hover:border-[hsl(var(--cyber-cyan))] transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <Trophy className="w-6 h-6 text-[hsl(var(--cyber-cyan))]" />
                  <h3 className="text-lg font-mono text-[hsl(var(--cyber-cyan))]">And many more...</h3>
                </div>
                <p className="text-gray-300 text-sm">Additional challenges and surprise categories</p>
              </div>
            </div>
          </motion.div>

          {/* Workshop Schedule */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-cyan))]/20 p-8 mb-8"
          >
            <h2 className="text-3xl font-mono text-[hsl(var(--cyber-cyan))] mb-6 neon-text-pink">Preparation Workshops</h2>
            <p className="text-gray-300 mb-6">
              Get ready for the CTF with our comprehensive workshop series covering essential cybersecurity concepts and tools.
            </p>
            
            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4 items-center p-4 border border-[hsl(var(--cyber-cyan))]/30 rounded-lg">
                <div className="md:col-span-1">
                  <div className="flex items-center gap-2 text-[hsl(var(--cyber-cyan))]">
                    <Calendar className="w-5 h-5" />
                    <span className="font-mono">November 5-7, 2025</span>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h3 className="text-xl font-mono text-white">CTF Preparation Workshops</h3>
                  <p className="text-gray-300">Covering web exploitation, cryptography, reverse engineering, and more</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button className="px-6 py-3 border-2 border-[hsl(var(--cyber-cyan))] text-[hsl(var(--cyber-cyan))] font-mono font-bold hover:bg-[hsl(var(--cyber-cyan))] hover:text-black transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Rulebook & Resources
              </button>
            </div>
          </motion.div> */}

          {/* Eligibility & Team Rules */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-mono text-[hsl(var(--cyber-cyan))] mb-6 neon-text">Eligibility & Team Rules</h2>
            
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/30 p-6 rounded-lg">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#FFD700] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-300">Open to Bangladeshi students from any institution (University, Polytechnic, College, School).</p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#FF1493] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-300">No industry professionals allowed; only current students.</p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#00FFFF] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-300">Student ID and verification will be required for prize claim.</p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#00FF00] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-300">Teams can have up to 4 members.</p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#FFD700] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-300">Cross-institution teams are allowed if all members are eligible students.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Important Notes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/20 p-6 text-center"
          >
            <h3 className="text-2xl font-mono text-[#FFD700] mb-4">First Ever CTF at CUET!</h3>
            <p className="text-gray-300">
              Be part of history in the making. Join us for the very first Capture the Flag competition 
              at Chittagong University of Engineering and Technology.
            </p>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/20 p-8 text-center"
          >
            <h3 className="text-2xl font-mono text-[#FFD700] mb-4">Need Help?</h3>
            <p className="text-gray-300 mb-4">Contact us for any queries about the competition</p>
            <div className="flex justify-center gap-6">
              <a href="mailto:eteteleverse@gmail.com?subject=Query%20For%20StealthFlags" className="flex items-center gap-2 text-[#00FFFF] hover:underline">
                <Mail className="w-5 h-5" />
                Email Us
              </a>
              <p> Ensure your subject is Query For StealthFlags</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default StealthFlags