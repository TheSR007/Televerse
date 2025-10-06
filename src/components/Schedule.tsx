import { motion } from 'framer-motion';
import { Clock, Zap, Users, Trophy } from 'lucide-react';

const scheduleItems = [
  {
    time: '09:00 AM',
    title: 'Registration & Welcome',
    description: 'Check-in and receive your cyberpunk credentials',
    icon: Users,
  },
  {
    time: '10:00 AM',
    title: 'Opening Keynote',
    description: 'The Future of Technology in the Cyberpunk Era',
    icon: Zap,
  },
  {
    time: '11:30 AM',
    title: 'Tech Workshops',
    description: 'Hands-on sessions: AI, Blockchain, VR/AR',
    icon: Clock,
  },
  {
    time: '01:00 PM',
    title: 'Networking Lunch',
    description: 'Connect with fellow tech enthusiasts',
    icon: Users,
  },
  {
    time: '02:30 PM',
    title: 'Panel Discussion',
    description: 'Industry Leaders on Digital Transformation',
    icon: Users,
  },
  {
    time: '04:00 PM',
    title: 'Hackathon Begins',
    description: 'Build the future in 4 hours',
    icon: Zap,
  },
  {
    time: '08:00 PM',
    title: 'Awards & Closing',
    description: 'Recognizing innovation and excellence',
    icon: Trophy,
  },
];

export const Schedule = () => {
  return (
    <section id="schedule" className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="scan-line absolute inset-0 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text-pink">
            EVENT SCHEDULE
          </h2>
          <div className="h-1 w-32 bg-accent mx-auto animate-glow" />
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-secondary/30" />

          {scheduleItems.map((item, index) => {
            const Icon = item.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative mb-12 flex items-center ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Content Card */}
                <div className={`flex-1 ${isEven ? 'md:pr-12 pl-16 md:pl-0' : 'md:pl-12 pl-16 md:pr-0'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="neon-border bg-card p-6 relative group hover:animate-glow cursor-pointer"
                  >
                    {/* Corner Brackets */}
                    <div className="absolute top-0 left-0 text-2xl text-secondary opacity-50">{'['}</div>
                    <div className="absolute top-0 right-0 text-2xl text-accent opacity-50">{']'}</div>
                    <div className="absolute bottom-0 left-0 text-2xl text-accent opacity-50">{'['}</div>
                    <div className="absolute bottom-0 right-0 text-2xl text-secondary opacity-50">{']'}</div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-secondary/20 neon-border-pink">
                        <Icon className="text-accent" size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="text-primary font-mono text-sm mb-1">{item.time}</div>
                        <h3 className="text-xl font-cyber text-foreground mb-2">{item.title}</h3>
                        <p className="text-muted-foreground font-mono text-sm">{item.description}</p>
                      </div>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  </motion.div>
                </div>

                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 180 }}
                    className="w-4 h-4 bg-secondary neon-border rotate-45 animate-pulse-neon"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
