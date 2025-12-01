import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

export const AmbassadorProgram = () => {
  const navigate = useNavigate();

  const handleCheckAmbassadors = () => navigate('/ambassadors');

  return (
    <section id="ambassador" className="relative py-20 overflow-hidden from-cyan-900/10 to-pink-900/10">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text-pink">
            CAMPUS AMBASSADOR
          </h2>
          <motion.div
            className="inline-block h-1 w-48"
            style={{
              background: "linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)))",
            }}
            animate={{ scaleX: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
        </motion.div>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Check Our Ambassadors */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="neon-border bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 p-8 rounded-xl text-center relative overflow-hidden cursor-pointer w-full max-w-[350px] md:max-w-[400px] mx-auto"
            onClick={handleCheckAmbassadors}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-yellow-500/5 to-pink-500/0 animate-pulse-slow" />
            <div className="relative z-10">
              <motion.h3
                className="text-2xl md:text-3xl font-cyber text-yellow-400 neon-text-yellow mb-4"
                animate={{
                  textShadow: [
                    "0 0 10px rgba(252, 238, 9, 0.8)",
                    "0 0 20px rgba(252, 238, 9, 0.9)",
                    "0 0 30px rgba(252, 238, 9, 0.8)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
              >
                Check Our Ambassadors
              </motion.h3>
              <p className="text-cyan-200 font-mono mb-6">
                See the faces powering TeleVerse across campuses!
              </p>
              <motion.button
                className="cyber-button px-8 py-4 bg-[#FCEE09] text-black font-cyber text-lg relative overflow-hidden group border-2 border-[#FCEE09]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center justify-center space-x-2 font-bold">
                  <span>View Ambassadors</span>
                  <ExternalLink size={20} />
                </span>
                <div className="absolute inset-0 bg-[#FCEE09] opacity-0 group-hover:opacity-70 blur-md transition-opacity duration-300 -z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </motion.button>
            </div>
            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyan-400 animate-ping" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-pink-400 animate-ping" style={{ animationDelay: '0.5s' }} />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-yellow-400 animate-ping" style={{ animationDelay: '1s' }} />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-cyan-400 animate-ping" style={{ animationDelay: '1.5s' }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};