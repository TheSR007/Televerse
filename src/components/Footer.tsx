import { motion } from 'framer-motion';
import { Mail, MapPin, Twitter, Facebook, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-secondary/20 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-cyber text-primary neon-text-yellow mb-4">
              TeleVerse 1.0
            </h3>
            <p className="text-muted-foreground font-mono text-sm mb-4 glitch-subtle" data-text="Shaped by Signal Ruled by Code">
              Shaped by Signal Ruled by Code
            </p>
            <div className="flex gap-3">
              {[
                // { Icon: Twitter, url: "https://twitter.com/eteteleverse" },
                { Icon: Facebook, url: "https://facebook.com/televerse1.0" },
                { Icon: Instagram, url: "https://instagram.com/eteteleverse/" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-secondary/20 text-secondary hover:bg-secondary hover:text-primary-foreground transition-colors"
                >
                  <social.Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-cyber text-foreground mb-4">QUICK LINKS</h4>
            <ul className="space-y-2">
              {[
                { name: 'About', href: '#about' },
                { name: 'Events', href: '#events' },
                { name: 'Schedule', href: '#schedule' },
                { name: 'Ambassadors', href: '/ambassadors' },
                // { name: 'Sponsors', href: '#sponsors' },
                { name: 'Memories', href: '#memories' }
              ].map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => {
                      if (link.href.startsWith('#')) {
                        // For section links, use smooth scroll
                        const element = document.querySelector(link.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      } else {
                        // For page links, navigate directly
                        window.location.href = link.href;
                      }
                    }}
                    className="text-muted-foreground hover:text-secondary transition-colors font-mono text-sm hover:translate-x-1 transform transition-transform"
                  >
                    {'>'} {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-cyber text-foreground mb-4">CONTACT</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="text-secondary mt-1" size={18} />
                <a 
                  href="https://maps.app.goo.gl/HreW6HuFHpfsDJ2NA" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-secondary transition-colors font-mono text-sm"
                >
                Department of ETE, CUET.
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-secondary" size={18} />
                <a
                  href="mailto:eteteleverse@gmail.com"
                  className="text-muted-foreground hover:text-secondary transition-colors font-mono text-sm"
                >
                  eteteleverse@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-secondary/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground font-mono text-sm">
              © 2025 TeleVerse 1.0 All rights reserved. Made by <motion.a
                  href="https://github.com/TheSR007"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.35 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center"
                >
                  TheSR
                </motion.a>.
            </p>
            {/* <div className="flex gap-6">
              <button className="text-muted-foreground hover:text-secondary transition-colors font-mono text-sm">
                Privacy Policy
              </button>
              <button className="text-muted-foreground hover:text-secondary transition-colors font-mono text-sm">
                Terms of Service
              </button>
            </div> */}
          </div>
        </div>

        {/* Decorative Elements */}
        {/* <div className="absolute bottom-4 left-4 text-4xl text-secondary opacity-20 animate-pulse-neon">
          {'</>'}
        </div>
        <div className="absolute bottom-4 right-4 text-4xl text-accent opacity-20 animate-pulse-neon" style={{ animationDelay: '1s' }}>
          {'{}'}
        </div> */}
      </div>
    </footer>
  );
};
