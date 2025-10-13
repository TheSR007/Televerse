import { motion } from 'framer-motion';
import { Users, Calendar, MapPin, Trophy, Code, Cpu, Shield, Brain } from 'lucide-react';

const stats = [
  {
    icon: Users,
    number: "3000+",
    label: "Participants",
    color: "hsl(var(--cyber-cyan))",
  },
  {
    icon: Trophy,
    number: "10+",
    label: "Events",
    color: "hsl(var(--cyber-yellow))",
  },
  {
    icon: Calendar,
    number: "3",
    label: "Days",
    color: "hsl(var(--cyber-pink))",
  },
  {
    icon: MapPin,
    number: "20+",
    label: "Universities",
    color: "hsl(var(--cyber-cyan2))",
  },
];

const competitions = [
  {
    icon: Cpu,
    title: "IOTrix",
    description: "IoT and Embedded Systems Competition",
    color: "hsl(var(--cyber-cyan))",
  },
  {
    icon: Shield,
    title: "StealthFlags",
    description: "Cybersecurity CTF Competition",
    color: "hsl(var(--cyber-pink))",
  },
  {
    icon: Code,
    title: "API Avengers",
    description: "Microservice Hackathon",
    color: "hsl(var(--cyber-yellow))",
  },
  {
    icon: Brain,
    title: "AI-fication",
    description: "AI & Machine Learning Challenge",
    color: "hsl(var(--cyber-cyan2))",
  },
];

export const About = () => {
  return (
    <section id="about" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="scan-line absolute inset-0 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text">
            ABOUT TELEVERSE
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
        </motion.div>

        {/* Main Content - Image on right for desktop, below for mobile */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="neon-border bg-card p-8 md:p-12 relative group mb-8">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400" />

              <p className="text-lg md:text-xl text-foreground font-mono leading-relaxed mb-6">
                <span className="text-cyan-400">{'>'}</span> TeleVerse 1.0 is the flagship event organized by the Department of Electronics and Telecommunication Engineering (ETE), CUET. This premier gathering brings together students, researchers, and industry professionals to showcase innovations, exchange knowledge, and participate in cutting-edge technical competitions.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground font-mono leading-relaxed mb-6">
                <span className="text-cyan-400">{'>'}</span> With the theme "SHAPED BY SIGNAL. RULED BY CODE", we're creating a dynamic platform for technical excellence, networking, and collaboration between academia and industry.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground font-mono leading-relaxed">
                <span className="text-cyan-400">{'>'}</span> Join us from November 20-22, 2025 at CUET premises for an unforgettable experience in innovation and technology.
              </p>

              <div className="scan-line absolute inset-0 pointer-events-none" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="neon-border bg-card p-4 text-center group cursor-pointer"
                  >
                    <Icon 
                      className="w-8 h-8 mx-auto mb-2" 
                      style={{ color: stat.color }} 
                    />
                    <div 
                      className="text-2xl font-bold font-mono mb-1"
                      style={{ color: stat.color }}
                    >
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground font-mono">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="neon-border bg-card p-6 relative group">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-pink-400" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-pink-400" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-pink-400" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-pink-400" />

              {/* Placeholder for event image - replace with actual image */}
              <div className="aspect-video bg-gradient-to-br from-cyan-500/20 to-pink-500/20 flex items-center justify-center mb-6">
                <div className="text-center">
                  <div className="text-4xl mb-4">🚀</div>
                  <p className="text-cyan-400 font-mono">TeleVerse 1.0</p>
                  <p className="text-pink-400 font-mono text-sm">Event Visual</p>
                </div>
              </div>

              <h3 className="text-2xl font-cyber text-foreground mb-4 text-center neon-text">
                NATIONAL COMPETITIONS
              </h3>

              {/* Competitions List */}
              <div className="space-y-3">
                {competitions.map((comp, index) => {
                  const Icon = comp.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3 p-3 hover:bg-cyan-500/10 transition-colors group"
                    >
                      <Icon 
                        className="w-6 h-6 flex-shrink-0" 
                        style={{ color: comp.color }} 
                      />
                      <div>
                        <div 
                          className="font-mono font-bold text-sm"
                          style={{ color: comp.color }}
                        >
                          {comp.title}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {comp.description}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="scan-line absolute inset-0 pointer-events-none" />
            </div>
          </motion.div>
        </div>

        {/* Additional Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="neon-border bg-card p-8 relative group">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-yellow-400" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-yellow-400" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-yellow-400" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-yellow-400" />

            <h3 className="text-2xl font-cyber text-yellow-400 neon-text-yellow mb-6 text-center">
              EVENT HIGHLIGHTS
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-mono">{'>'}</span>
                  <div>
                    <h4 className="text-foreground font-mono font-bold">Tech Talks & Seminars</h4>
                    <p className="text-muted-foreground text-sm">Industry experts sharing insights on emerging technologies</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-mono">{'>'}</span>
                  <div>
                    <h4 className="text-foreground font-mono font-bold">Gaming & Sports</h4>
                    <p className="text-muted-foreground text-sm">FIFA, eFootball, Chess, and Cricket tournaments</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-mono">{'>'}</span>
                  <div>
                    <h4 className="text-foreground font-mono font-bold">ETE Reunion</h4>
                    <p className="text-muted-foreground text-sm">Networking with alumni and industry professionals</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-mono">{'>'}</span>
                  <div>
                    <h4 className="text-foreground font-mono font-bold">Cultural Night</h4>
                    <p className="text-muted-foreground text-sm">Celebrations with performances and entertainment</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-mono">{'>'}</span>
                  <div>
                    <h4 className="text-foreground font-mono font-bold">Publication</h4>
                    <p className="text-muted-foreground text-sm">TeleTales - Official department magazine</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cyan-400 font-mono">{'>'}</span>
                  <div>
                    <h4 className="text-foreground font-mono font-bold">Networking</h4>
                    <p className="text-muted-foreground text-sm">Connect with 5000+ participants from 20+ universities</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="scan-line absolute inset-0 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};