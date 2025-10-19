import { motion } from 'framer-motion';
import { Users, Zap, MapPin, Trophy, Code, Cpu, Shield, Brain, Calendar, GamepadIcon, Mic, BookOpen, Network } from 'lucide-react';
import { getAllEvents } from "@/lib/event_data"
import { Link } from "react-router-dom"

const events = getAllEvents()

const stats = [
  {
    icon: Users,
    number: "3000+",
    label: "Participants",
    color: "hsl(var(--cyber-cyan))",
  },
  {
    icon: Trophy,
    number: "355K+",
    label: "Prizepool",
    color: "hsl(var(--cyber-yellow))",
  },
  {
    icon: Zap,
    number: "10+",
    label: "Events",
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
    slug: "iotrix",
    description: "IoT and Embedded Systems Competition",
    color: "hsl(var(--cyber-pink))",
  },
  {
    icon: Shield,
    title: "StealthFlags",
    slug: "stealthflags",
    description: "Cybersecurity CTF Competition",
    color: "hsl(var(--cyber-cyan))",
  },
  {
    icon: Code,
    title: "API Avengers",
    slug: "api-avengers",
    description: "Microservice Hackathon",
    color: "hsl(var(--cyber-yellow))",
  },
  {
    icon: Brain,
    title: "AI-FICATION",
    slug: "ai-fication",
    description: "AI & Machine Learning Challenge",
    color: "hsl(var(--cyber-purple))",
  },
];

const highlights = [
  {
    icon: Mic,
    title: "TalkByte",
    description: "Industry experts sharing insights on emerging technologies",
  },
  {
    icon: GamepadIcon,
    title: "Gaming & Sports",
    description: "FIFA, eFootball, Chess, and Intra Dept Cricket tournaments",
  },
  {
    icon: Calendar,
    title: "ETE Reunion",
    description: "ETE Dept current students networking with ETE alumni",
  },
  {
    icon: Users,
    title: "Cultural Night",
    description: "Celebrations with performances and entertainment",
  },
  {
    icon: BookOpen,
    title: "Publication",
    description: "TeleTales - Official departmental magazine",
  },
  {
    icon: Network,
    title: "Networking",
    description: "Connect with 3000+ participants from 20+ universities",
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
            ABOUT ETE & TELEVERSE 1.0
          </h2>
          <motion.div
            className="inline-block h-1 w-40"
            style={{
              background: "linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)))",
            }}
            animate={{
              scaleX: [1, 1.8, 1],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        </motion.div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8 items-stretch mb-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 flex flex-col"
          >
            <div className="neon-border bg-card p-6 md:p-8 relative group flex-1 mb-6">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-400" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-400" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan-400" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-400" />

              <p className="text-base md:text-lg lg:text-xl text-foreground leading-relaxed mb-4">
                <span className="text-cyan-400">{'>'}</span> In today’s fast-evolving digital era, communication engineering drives the pulse of global connectivity — blending signal processing, electronics, and coding to power intelligent systems that shape our world. To lead this technological frontier, CUET established the Department of Electronics and Telecommunication Engineering (ETE) in 2012, committed to nurturing innovative minds with the skills to transform ideas into impact.
              </p>
              <p className="text-base md:text-lg lg:text-xl text-foreground leading-relaxed mb-4">
                <span className="text-cyan-400">{'>'}</span> TeleVerse 1.0 is the flagship technology festival of CUET ETE — a thrilling celebration of innovation, creativity, and collaboration. It unites the brightest talents in electronics, telecommunications, and computing, inviting students from all backgrounds to dive into the ever-expanding universe of technology through national competitions like IOTrix, StealthFlags, API Avengers, and AI-Fications.
              </p>
              <p className="text-base md:text-lg lg:text-xl text-foreground leading-relaxed">
                <span className="text-cyan-400">{'>'}</span> With 3,000+ participants and a 355k+ prize pool, TeleVerse 1.0 is set to make waves in Bangladesh’s tech scene — igniting innovation, empowering collaboration, and redefining the future of intelligent communication.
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
            className="flex-1 flex flex-col"
          >
            <div className="neon-border bg-card p-6 relative group flex-1">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-pink-400" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-pink-400" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-pink-400" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-pink-400" />

              {/* Event Visual */}
              <div className="aspect-video bg-gradient-to-br from-cyan-500/10 to-pink-500/10 flex items-center justify-center mb-6 rounded-lg overflow-hidden border-2 border-cyan-500/30 relative group hover:border-cyan-500/50 transition-all duration-300">
                <img 
                  src="/event_logo.webp" 
                  alt="TeleVerse 1.0 Event Logo" 
                  className="w-full h-full object-contain relative z-10 transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback in case image doesn't load
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement!;
                    parent.innerHTML = `
                      <div class="text-center relative z-10 w-full h-full flex items-center justify-center">
                        <div>
                          <div class="text-4xl mb-4">🚀</div>
                          <p class="text-cyan-400 font-mono">TeleVerse 1.0</p>
                          <p class="text-pink-400 font-mono text-sm">Event Logo</p>
                        </div>
                      </div>
                    `;
                  }}
                />
                
                {/* Corner accents */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400 opacity-60" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-400 opacity-60" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400 opacity-60" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-400 opacity-60" />
              </div>

              <h3 className="text-2xl font-cyber text-foreground mb-4 text-center neon-text">
                NATIONAL COMPETITIONS
              </h3>

              {/* Competitions List */}
              <div className="space-y-3">
                {competitions.map((comp, index) => {
                  const Icon = comp.icon;
                  return (
                    <Link 
                      to={`/events/${comp.slug}`}
                      className="flex-1"
                      onClick={() => window.scrollTo(0, 0)}
                    >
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
                    </Link>
                  );
                })}
              </div>

              <div className="scan-line absolute inset-0 pointer-events-none" />
            </div>
          </motion.div>
        </div>

        {/* Event Highlights */}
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
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <div key={index} className="flex items-start gap-3">
                    <Icon className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-foreground font-mono font-bold text-base md:text-lg">
                        {highlight.title}
                      </h4>
                      <p className="text-muted-foreground text-sm md:text-base">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="scan-line absolute inset-0 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};