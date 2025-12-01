import { motion } from 'framer-motion';

const sponsorTiers = [
  { tier: 'Title', color: 'accent', sponsors: ['PowerChina'] },
  { tier: 'Prime', color: 'secondary', sponsors: ['Weber', 'BRB', 'Microtech', 'Era'] },
  { tier: 'Gold', color: 'primary', sponsors: ['PSDC', 'Paramount', 'Doreen'] },
  { tier: 'Silver', color: 'primary', sponsors: ['Adex', 'Mime'] },
];

export const Sponsors = () => {
  return (
    <section id="sponsors" className="relative py-12 md:py-20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-cyber mb-3 md:mb-4 neon-text-pink">OUR SPONSORS</h2>
          <motion.div
            className="inline-block h-1 w-32 md:w-40"
            style={{
              background: "linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)))",
            }}
            animate={{ scaleX: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-10 md:space-y-12">
          {sponsorTiers.map((tier) => {
            const count = tier.sponsors.length;
            let gridClass = 'grid-cols-1 gap-4 sm:gap-6';
            if (count === 4) gridClass = 'grid-cols-2 gap-4 sm:gap-6';
            if (count === 3) gridClass = 'grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6';
            if (count === 2) gridClass = 'grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6';

            return (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className={`text-xl sm:text-2xl md:text-3xl font-cyber mb-4 md:mb-6 text-${tier.color}`}>
                  {tier.tier.toUpperCase()} SPONSOR
                </h3>

                <div className={`grid ${gridClass} place-items-center max-w-4xl mx-auto`}>
                  {tier.sponsors.map((sponsor, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className={`relative group neon-border-${tier.color} rounded-lg p-3 md:p-4 transition
                        ${tier.color === 'accent' ? 'hover:bg-accent/10' : ''}
                        ${tier.color === 'primary' ? 'hover:bg-primary/10' : ''}
                        ${tier.color === 'secondary' ? 'hover:bg-secondary/10' : ''}
                        glow-${tier.color}`}
                    >
                      <img
                        src={`/sponsors/${sponsor.replace(/\s+/g, '').toLowerCase()}.webp`}
                        alt={`${sponsor} logo`}
                        className={`h-16 sm:h-20 md:h-28 max-w-[120px] sm:max-w-[140px] md:max-w-[180px] object-contain transition duration-300 
                          filter group-hover:drop-shadow-[0_0_8px_hsl(var(--${tier.color}))]`}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Become a Sponsor CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="max-w-2xl mx-auto neon-border bg-card p-8 relative group">
            <h3 className="text-2xl font-cyber text-foreground mb-4">
              BECOME A SPONSOR
            </h3>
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
        </motion.div> */}
      </div>
    </section>
  );
};