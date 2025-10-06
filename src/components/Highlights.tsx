import { motion } from 'framer-motion';
import { Award, Cpu, Lightbulb, Rocket } from 'lucide-react';

const highlights = [
  {
    icon: Award,
    title: '$50K Prize Pool',
    description: 'Compete in hackathons and challenges',
    stat: '50K+',
  },
  {
    icon: Cpu,
    title: 'Cutting-Edge Tech',
    description: 'Latest tools and frameworks',
    stat: '20+',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Labs',
    description: 'Hands-on workshops and demos',
    stat: '15+',
  },
  {
    icon: Rocket,
    title: 'Startup Pitches',
    description: 'Present your ideas to investors',
    stat: '10+',
  },
];

export const Highlights = () => {
  return (
    <section id="highlights" className="relative py-20 overflow-hidden">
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
            EVENT HIGHLIGHTS
          </h2>
          <div className="h-1 w-32 bg-secondary mx-auto animate-glow" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-16">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="neon-border bg-card p-6 relative group cursor-pointer"
              >
                <div className="text-center">
                  <div className="inline-block p-4 bg-gradient-to-br from-secondary/20 to-accent/20 mb-4 neon-border-pink">
                    <Icon className="text-primary" size={48} />
                  </div>
                  
                  <div className="text-5xl font-cyber text-secondary mb-2 animate-pulse-neon">
                    {highlight.stat}
                  </div>
                  
                  <h3 className="text-xl font-cyber text-foreground mb-2">{highlight.title}</h3>
                  <p className="text-muted-foreground font-mono text-sm">{highlight.description}</p>
                </div>

                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent" />

                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="neon-border bg-card p-8 md:p-12 text-center relative"
          >
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent" />

            <h3 className="text-3xl font-cyber text-primary mb-6 neon-text-yellow">
              WHY ATTEND?
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="text-secondary font-mono mb-2">{'>'} LEARN</div>
                <p className="text-muted-foreground text-sm">
                  From industry experts and cutting-edge workshops
                </p>
              </div>
              <div>
                <div className="text-secondary font-mono mb-2">{'>'} NETWORK</div>
                <p className="text-muted-foreground text-sm">
                  With innovators, entrepreneurs, and tech leaders
                </p>
              </div>
              <div>
                <div className="text-secondary font-mono mb-2">{'>'} BUILD</div>
                <p className="text-muted-foreground text-sm">
                  Your skills and projects with hands-on experience
                </p>
              </div>
            </div>

            <div className="scan-line absolute inset-0 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
