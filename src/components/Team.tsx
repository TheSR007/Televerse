import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';

const teamMembers = [
  {
    name: 'Dr. Sarah Chen',
    role: 'AI Research Lead',
    bio: 'Pioneering neural networks & machine learning',
  },
  {
    name: 'Marcus Rivera',
    role: 'Blockchain Architect',
    bio: 'Decentralizing the future of finance',
  },
  {
    name: 'Elena Volkov',
    role: 'VR/AR Director',
    bio: 'Creating immersive digital experiences',
  },
  {
    name: 'James Wu',
    role: 'Cybersecurity Expert',
    bio: 'Protecting the digital frontier',
  },
  {
    name: 'Aria Singh',
    role: 'Quantum Computing',
    bio: 'Computing beyond classical limits',
  },
  {
    name: 'Alex Turner',
    role: 'IoT Specialist',
    bio: 'Connecting the physical & digital worlds',
  },
];

export const Team = () => {
  return (
    <section id="team" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="scan-line absolute inset-0 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text-yellow">
            FEATURED SPEAKERS
          </h2>
          <div className="h-1 w-32 bg-primary mx-auto animate-glow" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="neon-border bg-card relative group cursor-pointer overflow-hidden"
            >
              {/* Image Placeholder with Gradient */}
              <div className="h-64 bg-gradient-to-br from-secondary/30 via-accent/30 to-primary/30 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-cyber text-foreground/20">
                    {member.name.charAt(0)}
                  </div>
                </div>
                <div className="scan-line absolute inset-0" />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-cyber text-foreground mb-1">{member.name}</h3>
                <div className="text-primary font-mono text-sm mb-3">{member.role}</div>
                <p className="text-muted-foreground text-sm font-mono mb-4">{member.bio}</p>

                {/* Social Links */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="p-2 bg-secondary/20 text-secondary hover:bg-secondary hover:text-primary-foreground transition-colors"
                  >
                    <Twitter size={16} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="p-2 bg-secondary/20 text-secondary hover:bg-secondary hover:text-primary-foreground transition-colors"
                  >
                    <Linkedin size={16} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="p-2 bg-secondary/20 text-secondary hover:bg-secondary hover:text-primary-foreground transition-colors"
                  >
                    <Github size={16} />
                  </motion.button>
                </div>
              </div>

              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-accent" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-accent" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-accent" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-accent" />

              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none animate-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
