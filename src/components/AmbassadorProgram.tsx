import { motion } from 'framer-motion';
import { Award, Users, Star, Target, Clock, ExternalLink } from 'lucide-react';

export const AmbassadorProgram = () => {
  const benefits = [
    {
      icon: Award,
      title: 'National Recognition',
      description: 'E-Certificate & Official Ambassador Title'
    },
    {
      icon: Star,
      title: 'Exclusive Benefits',
      description: 'Special competition discounts & perks'
    },
    {
      icon: Users,
      title: 'Leadership Experience',
      description: 'Develop leadership & networking skills'
    },
    {
      icon: Target,
      title: 'National Spotlight',
      description: 'Featured on our national platform'
    }
  ];

  const handleApplyClick = () => {
    window.open('https://forms.gle/dL5mdrmKbmDb9EgT6', '_blank');
  };

  return (
    <section id="ambassador" className="relative py-20 overflow-hidden from-cyan-900/10 to-pink-900/10">
      {/* Background Effects */}
      {/* <div className="absolute inset-0 cyber-grid opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-pink-500/5" />
      <div className="scan-line absolute inset-0 pointer-events-none" /> */}
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-6xl font-cyber mb-4 neon-text-pink"
          >
            CAMPUS AMBASSADOR
          </h2>
          <motion.div
            className="inline-block h-1 w-32"
            style={{
              background: "linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)), hsl(var(--cyber-yellow)))",
            }}
            animate={{
              scaleX: [1, 1.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
          {/* <motion.h3 
            className="text-xl md:text-2xl font-cyber mb-2 neon-text"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <span className="block text-cyan-400">Lead.</span>
            <span className="block text-pink-400">Represent.</span>
            <span className="block text-yellow-400">Inspire.</span>
          </motion.h3> */}
          
          {/* <motion.p 
            className="text-xl md:text-2xl text-cyan-200 max-w-4xl mx-auto font-mono mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Become a <span className="text-yellow-400 font-cyber">TeleVerse 1.0</span> Campus Ambassador 
            and bring the tech revolution to your campus!
          </motion.p> */}

          {/* <div className="h-1 w-48 bg-gradient-to-r from-cyan-400 to-pink-400 mx-auto neon-border rounded-full" /> */}
        </motion.div>

        {/* <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto"> */}
          {/* Left Column - Benefits */}
          {/* <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-cyber text-yellow-400 neon-text-yellow mb-6">
                ✨ Why Join?
              </h3>
            </div>

            <div className="grid gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="flex items-start space-x-4 p-4 bg-black/30 backdrop-blur-sm rounded-lg neon-border group cursor-pointer"
                  >
                    <div className="flex-shrink-0 p-3 bg-gradient-to-br from-cyan-500/20 to-pink-500/20 rounded-lg neon-border">
                      <Icon className="text-cyan-400 group-hover:text-yellow-400 transition-colors" size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-cyber text-cyan-400 group-hover:text-yellow-400 transition-colors mb-2">
                        {benefit.title}
                      </h4>
                      <p className="text-cyan-200 text-sm font-mono">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div> */}

          {/* Right Column - Mission & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 "
          >
            {/* Mission Card */}
            {/* <div className="neon-border bg-black/40 backdrop-blur-sm p-8 rounded-xl relative">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-yellow-400" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-yellow-400" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-yellow-400" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-yellow-400" />
              
              <h3 className="text-2xl font-cyber text-yellow-400 neon-text-yellow mb-4">
                🎯 Your Mission:
              </h3>
              <p className="text-cyan-200 text-lg font-mono leading-relaxed">
                Spread the word, inspire participation & be the bridge between{' '}
                <span className="text-yellow-400 font-cyber">TeleVerse 1.0</span> and your university!
              </p>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-pink-500/10 rounded-lg border border-cyan-400/30">
                <div className="flex items-center space-x-3 text-cyan-300">
                  <Clock className="text-yellow-400" size={20} />
                  <span className="font-cyber text-sm">DEADLINE:</span>
                  <span className="text-yellow-400 font-mono font-bold">15th October 2025</span>
                </div>
              </div>
            </div> */}

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="neon-border bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 p-8 rounded-xl text-center relative overflow-hidden cursor-pointer w-full max-w-[350px] md:max-w-[400px] mx-auto"
              onClick={handleApplyClick}
            >
              {/* Animated background gradient */}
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
                  👉 Apply Now!
                </motion.h3>
                
                <p className="text-cyan-200 font-mono mb-6">
                  Make your campus shine on the national stage!
                </p>

                <motion.button
                  className="cyber-button px-8 py-4 bg-[#FCEE09] text-black font-cyber text-lg relative overflow-hidden group border-2 border-[#FCEE09]"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2 font-bold">
                    <span>Apply Now</span>
                    <ExternalLink size={20} />
                  </span>
                  
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-[#FCEE09] opacity-0 group-hover:opacity-70 blur-md transition-opacity duration-300 -z-10" />
                  
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </motion.button>
              </div>

              {/* Corner accents */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyan-400 animate-ping" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-pink-400 animate-ping" style={{ animationDelay: '0.5s' }} />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-yellow-400 animate-ping" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-cyan-400 animate-ping" style={{ animationDelay: '1.5s' }} />
            </motion.div>
          </motion.div>
        {/* </div> */}
      </div>
    </section>
  );
};