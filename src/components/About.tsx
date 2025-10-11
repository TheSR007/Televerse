import { motion } from 'framer-motion';
import { Code, Users, Zap, Globe } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: 'Cutting-Edge Tech',
    description: 'Explore AI, blockchain, VR/AR, and emerging technologies shaping tomorrow',
  },
  {
    icon: Users,
    title: 'Network & Connect',
    description: 'Meet industry leaders, innovators, and fellow tech enthusiasts',
  },
  {
    icon: Zap,
    title: 'Hands-On Workshops',
    description: 'Interactive sessions to learn and build with the latest tools',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description: 'Insights from international speakers and diverse viewpoints',
  },
];

export const About = () => {
  return (
    <section id="about" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      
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

        <div className="max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="neon-border bg-card p-8 md:p-12 relative group"
          >
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent" />

            <p className="text-lg md:text-xl text-foreground font-mono leading-relaxed mb-6">
              <span className="text-primary">{'>'}</span> TeleVerse 2025 is the ultimate convergence of technology, innovation, and cyberpunk culture. 
              Join us for an immersive experience that pushes the boundaries of what's possible in the digital age.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground font-mono leading-relaxed">
              <span className="text-primary">{'>'}</span> From keynote speeches by industry pioneers to hands-on hackathons, 
              this event is your gateway to the future of technology and digital transformation.
            </p>

            <div className="scan-line absolute inset-0 pointer-events-none" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="neon-border bg-card p-6 relative group cursor-pointer hover:animate-glow"
              >
                <div className="absolute top-0 left-0 text-3xl text-secondary opacity-30">{'<'}</div>
                <div className="absolute bottom-0 right-0 text-3xl text-accent opacity-30">{'>'}</div>

                <div className="flex items-start gap-4">
                  <div className="p-4 bg-gradient-to-br from-secondary/20 to-accent/20 neon-border-pink">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-cyber text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground font-mono text-sm">{feature.description}</p>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
