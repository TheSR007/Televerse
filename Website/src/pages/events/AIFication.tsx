import { motion } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"

import { ArrowLeft, Calendar, Clock, MapPin, Trophy, ExternalLink, Users, Code, Cpu, Download, Mail, Phone } from "lucide-react"

const AIFication = () => {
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
          <div className="relative rounded-lg lg:rounded-none overflow-hidden group mb-8 lg:mb-12">
            {/* Background Image with Gradient Overlay */}
            <div className="absolute inset-0 overflow-hidden">
              <img 
                src="/ai_fication_bg.webp" 
                alt="AI-Fication background"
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
                src="/ai_fication.webp" 
                alt="AI-Fication logo"
                className="w-full h-full object-contain transition-all duration-500 group-hover:brightness-125 group-hover:contrast-110"
                style={{
                  filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.7))'
                }}
              />
              {/* Strong glow effect */}
              <div 
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-40 blur-xl transition-all duration-500 -z-10"
                style={{
                  backgroundColor: 'hsl(var(--cyber-purple))',
                }}
              />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center p-6 lg:p-8">
              {/* Category Badge */}
              <div className="flex justify-start mb-4 lg:mb-6">
                <div className="inline-block px-3 py-1 lg:px-4 lg:py-2 font-mono text-xs lg:text-sm font-bold border-2 bg-black/70 backdrop-blur-sm rounded-sm text-[hsl(var(--cyber-purple))] border-[hsl(var(--cyber-purple))] shadow-[0_0_15px_hsl(var(--cyber-purple))]">
                  AIQuest
                </div>
              </div>

              {/* Title */}
              <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold font-mono text-[#00F0FF] mb-3 lg:mb-4 neon-text">
                AI-FICATION
              </div>
              
              {/* Tagline */}
              <p className="text-2xl font-mono text-[#FFD700] mb-3 lg:mb-4 neon-text-yellow">
                Transform the world with perceptron
              </p>
              
              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 lg:mb-8">
                A competitive AI hackathon designed to bring together talented individuals and teams to solve real-world problems through innovative artificial intelligence solutions. Participants will showcase their technical expertise, creativity, and problem-solving abilities across both online and offline phases.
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
                  href="https://docs.google.com/forms/d/1Si8Te7tqeR0m2RhewW7bcA8_fumXdl7AsCZfm95h9bM/viewform?pli=1&pli=1&edit_requested=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00F0FF] to-[#00FF94] text-black font-mono font-bold hover:shadow-md hover:shadow-[#00F0FF]/20 transition-all duration-300 justify-center rounded-sm"
                >
                  Registration Closed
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
                  href="https://drive.google.com/file/d/1PzT_4PP4PJ1eTeqnbdHexE5xN1cbdmoi/view?usp=sharing"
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

          {/* Prize Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/20 p-8 mb-8"
          >
            <h2 className="text-3xl font-mono text-[#FFD700] mb-6 neon-text-yellow">Prize Breakdown (Total: 70,000 Tk)</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-300">
              <div className="text-center p-4 border border-[#FFD700]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[#FFD700] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[#FFD700]">Champion</h3>
                <p className="text-2xl font-bold text-white">30,000 Tk</p>
              </div>
              <div className="text-center p-4 border border-[#C0C0C0]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[#C0C0C0] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[#C0C0C0]">1st Runner-up</h3>
                <p className="text-2xl font-bold text-white">20,000 Tk</p>
              </div>
              <div className="text-center p-4 border border-[#CD7F32]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[#CD7F32] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[#CD7F32]">2nd Runner-up</h3>
                <p className="text-2xl font-bold text-white">15,000 Tk</p>
              </div>
              <div className="text-center p-4 border border-[#00FFFF]/30 rounded-lg">
                <Trophy className="w-8 h-8 text-[#00FFFF] mx-auto mb-2" />
                <h3 className="text-xl font-mono text-[#00FFFF]">CUET Rising Team</h3>
                <p className="text-2xl font-bold text-white">5,000 Tk</p>
              </div>
            </div>
          </motion.div>

          {/* Phases Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-mono text-[#00FFFF] mb-8 text-center  neon-text">Competition Phases</h2>
            
            {/* Phase 1 */}
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/30 p-8 mb-8">
              <h3 className="text-2xl font-mono text-[#00FFFF] mb-4">Phase 1: Online Competition</h3>
              <p className="text-gray-300 mb-6">
                Participants will submit their solutions through Kaggle platform. The competition problem will be 
                released on Kaggle at the start of the online phase. Evaluation based on hidden test sets.
              </p>
              
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center gap-3 text-gray-300">
                  <Calendar className="w-5 h-5 text-[#00FFFF]" />
                  <span className="font-mono">Nov 7, 2025</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-[#FFD700]" />
                  <span className="font-mono">Online (Kaggle)</span>
                </div>
                <div className="text-[hsl(var(--cyber-yellow))] text-sm font-mono">Registration Fee 750 BDT/Team</div>
              </div>

                <div className="flex gap-4">
                  {/* Buttons Container */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Registration Button */}
                    {/* <motion.a
                      href="https://docs.google.com/forms/d/1Si8Te7tqeR0m2RhewW7bcA8_fumXdl7AsCZfm95h9bM/viewform?pli=1&pli=1&edit_requested=true"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00F0FF] to-[#00FF94] text-black font-mono font-bold hover:shadow-md hover:shadow-[#00F0FF]/20 transition-all duration-300 justify-center rounded-sm"
                    >
                      Register for Phase 1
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
                      href="https://drive.google.com/file/d/1PzT_4PP4PJ1eTeqnbdHexE5xN1cbdmoi/view?usp=sharing"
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

            {/* Results Announcement */}
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/30 p-6 mb-8">
              <h3 className="text-xl font-mono text-[#FFD700] mb-4">Online Phase Results Announcement</h3>
              <div className="flex items-center gap-3 text-gray-300 mb-2">
                <Calendar className="w-5 h-5 text-[#FFD700]" />
                <span className="font-mono">TBA</span>
              </div>
              <p className="text-gray-300">Results published on Kaggle based on Private test Score.</p>
            </div>

            {/* Submission Deadline */}
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/30 p-6 mb-8">
              <h3 className="text-xl font-mono text-[#FFD700] mb-4">Resources Submission Deadline</h3>
              <div className="flex items-center gap-3 text-gray-300 mb-2">
                <Calendar className="w-5 h-5 text-[#FFD700]" />
                <span className="font-mono">November 18, 00:00 </span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-[#FFD700]" />
                  <span className="font-mono">on Google Classroom</span>
                </div>
            </div>

            {/* Top Teams Announcement */}
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-yellow))]/30 p-6 mb-8">
              <h3 className="text-xl font-mono text-[hsl(var(--cyber-yellow))] mb-4">Top 12 Teams Announcement</h3>
              <div className="flex items-center gap-3 text-gray-300 mb-2">
                <Calendar className="w-5 h-5 text-[hsl(var(--cyber-yellow))]" />
                <span className="font-mono">November 18, 2025</span>
              </div>
              <p className="text-gray-300">Selection will be made on the basis of online phase results and originality of the submitted resources</p>
            </div>

            {/* Phase 2 */}
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/30 p-8">
              <h3 className="text-2xl font-mono text-[#00FFFF] mb-4">Phase 2: Final Presentation (On-Site)</h3>
              <p className="text-gray-300 mb-6">
                The top 12 teams will present their final solutions in front of judges and audience. 
                Each team gets 8 minutes to present followed by a 5 minutes Q&A session.
              </p>
              <p> Note: The organizing committee/admin reserves the right to change the dates if necessary. </p>
              
              <br></br>
              <button className="px-6 py-3 bg-[hsl(var(--cyber-yellow))] text-black font-mono font-bold transition-colors">
                Finish Phase 1 First!
              </button>
            </div>
          </motion.div>

          {/* Competition Rules and Guidelines*/}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="grid md:grid-cols-2 gap-8 mb-12"
          >
            {/* Competition Rules */}
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-yellow))]/20 p-6">
              <h3 className="text-2xl font-mono text-[hsl(var(--cyber-yellow))] mb-4">Competition Rules</h3>
              <div className="space-y-4 text-gray-300">
                {/* Rules 1-7 */}
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <span className="text-[hsl(var(--cyber-yellow))] font-mono text-sm mt-0.5">1.</span>
                    <span>Use of external datasets and fine-tuned models must respect licenses and terms.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[hsl(var(--cyber-yellow))] font-mono text-sm mt-0.5">2.</span>
                    <span>Only open-source models are permitted.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[hsl(var(--cyber-yellow))] font-mono text-sm mt-0.5">3.</span>
                    <span>APIs or closed-source commercial models (e.g. <strong>OpenAI, Gemini, Claude</strong>, etc.) are not allowed.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[hsl(var(--cyber-yellow))] font-mono text-sm mt-0.5">4.</span>
                    <span>Teams must clearly disclose any pretrained models, datasets, or generated content used in their work.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[hsl(var(--cyber-yellow))] font-mono text-sm mt-0.5">5.</span>
                    <span>Plagiarism or misrepresentation results in disqualification.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[hsl(var(--cyber-yellow))] font-mono text-sm mt-0.5">6.</span>
                    <span>Manual labeling of the test dataset is prohibited and will lead to disqualification.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[hsl(var(--cyber-yellow))] font-mono text-sm mt-0.5">7.</span>
                    <span>The organizing committee's decisions are final.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Participation Guidelines */}
            <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-yellow))]/20 p-6">
              <h3 className="text-2xl font-mono text-[hsl(var(--cyber-yellow))] mb-4">Participation Guidelines</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                  Team size: 1-3 members
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                  Cross-institution teams allowed
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                  A Participant can register with only one team
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                  All participants get certificates
                </div>
              </div>
            </div>
      
          </motion.div>

          {/* Judging/Scoring Criteria Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-mono text-[#00FFFF] mb-8 text-center neon-text">JUDGING/SCORING CRITERIA</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-black/50 backdrop-blur-sm border-2 border-[#00FFFF]/20 p-6">
                <h3 className="text-2xl font-mono text-[#00FFFF] mb-4">Online Phase</h3>
                
                <div className="space-y-4 text-gray-300">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-[#00FFFF] rounded-full" />
                      <span className="font-mono text-[#00FFFF]">Leaderboard Performance</span>
                    </div>
                    <div className="ml-5">
                      <div className="flex items-center gap-2 text-[#00FFFF] font-mono text-lg">
                        70% of total score
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 backdrop-blur-sm border-2 border-[hsl(var(--cyber-yellow))]/20 p-6">
                <h3 className="text-2xl font-mono text-[hsl(var(--cyber-yellow))] mb-4">Offline Phase</h3>
                
                <div className="space-y-4 text-gray-300">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-[hsl(var(--cyber-yellow))] rounded-full" />
                      <span className="font-mono text-[hsl(var(--cyber-yellow))]">Final Presentation & Evaluation</span>
                    </div>
                    <div className="ml-5">
                      <div className="flex items-center gap-2 text-[hsl(var(--cyber-yellow))] font-mono text-lg">
                        30% of total score
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Classroom Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="bg-gradient-to-r from-[#00FFFF]/10 to-[#FFD700]/10 backdrop-blur-sm border-2 border-[#00FFFF]/30 p-6 text-center mb-12"
            >
              <p className="text-gray-300">
                Further instructions and updates will be shared on{" "}
                <span className="text-[#FFD700] font-bold font-mono text-lg neon-text-yellow">
                  Google Classroom
                </span>
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="bg-black/50 backdrop-blur-sm border-2 border-[#FFD700]/20 p-8 text-center mb-12"
          >
            <h2 className="text-3xl font-mono text-[#FFD700] mb-6 neon-text-yellow">Contact Information</h2>
            
            <div className="grid md:grid-cols-1 gap-6 mb-6">
              <div className="text-center">
                <h4 className="text-xl text-[#00FFFF] mb-2">S.M. Shahriar</h4>
                <p className="text-gray-300 mb-1">Event Lead</p>
                <a href="tel:+8801876220119" className="text-[hsl(var(--cyber-pink))] hover:underline flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  +8801876220119
                </a>
                <a href="mailto:mdjunayed573@gmail.com" className="text-[#00FFFF] hover:underline flex items-center justify-center gap-2 mt-2">
                  <Mail className="w-4 h-4" />
                  mdjunayed573@gmail.com
                </a>
              </div>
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

export default AIFication