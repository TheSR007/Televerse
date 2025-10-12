import { motion } from 'framer-motion';

const sponsorTiers = [
  {
    tier: 'Platinum',
    color: 'primary',
    sponsors: ['TechCorp Global', 'Quantum Systems'],
  },
  {
    tier: 'Gold',
    color: 'secondary',
    sponsors: ['NeuralNet AI', 'CyberSecure Inc', 'DataVerse Labs'],
  },
  {
    tier: 'Silver',
    color: 'accent',
    sponsors: ['Cloud Innovations', 'BlockChain Pro', 'IoT Solutions', 'VR Worlds'],
  },
];

export const Sponsors = () => {
  return (
    <section id="sponsors" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text-pink">
            OUR SPONSORS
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

        <div className="max-w-5xl mx-auto space-y-12">
          {sponsorTiers.map((tier, tierIndex) => (
            <motion.div
              key={tier.tier}
              initial={{ opacity: 0, x: tierIndex % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h3 className={`text-2xl md:text-3xl font-cyber mb-8 text-${tier.color}`}>
                {tier.tier.toUpperCase()} TIER
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tier.sponsors.map((sponsor, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className={`neon-border bg-card p-8 relative group cursor-pointer hover:animate-glow`}
                  >
                    <div className="absolute top-0 left-0 text-2xl text-secondary opacity-30">{'['}</div>
                    <div className="absolute bottom-0 right-0 text-2xl text-accent opacity-30">{']'}</div>

                    {/* Sponsor Logo Placeholder */}
                    <div className="h-24 flex items-center justify-center mb-4 relative">
                      <div className={`text-3xl font-cyber text-${tier.color} text-center`}>
                        {sponsor}
                      </div>
                      <div className="scan-line absolute inset-0 opacity-0 group-hover:opacity-100" />
                    </div>

                    {/* Hover Effect */}
                    <div className={`absolute inset-0 bg-${tier.color}/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Become a Sponsor CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="max-w-2xl mx-auto neon-border bg-card p-8 relative group">
            <h3 className="text-2xl font-cyber text-foreground mb-4">
              BECOME A SPONSOR
            </h3>
            <p className="text-muted-foreground font-mono mb-6">
              Partner with us to shape the future of technology and innovation
            </p>
            <motion.button
              onClick={() => window.location.href = 'mailto:eteteleverse@gmail.com'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cyber-button px-8 py-3 bg-secondary text-secondary-foreground font-cyber neon-border hover:bg-secondary/80"
            >
              CONTACT US
            </motion.button>

            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
