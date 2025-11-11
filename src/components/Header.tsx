import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const logo = '/logo.webp';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Events', href: '#events' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Ambassadors', href: '/ambassadors' }, // Ambassador
    // { name: 'Sponsors', href: '#sponsors' }, //SPonsors
    { name: 'Memories', href: '#memories' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
  setIsMobileMenuOpen(false);
  setTimeout(() => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, 100);
};

  return (
    <motion.header
      initial={{ y: -20 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-lg border-b border-secondary/20'
          : 'bg-background/40 backdrop-blur-md'
      }`}
    >
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-start">
          {/* Logo */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-2xl md:text-3xl font-cyber text-primary neon-text-yellow hover:animate-pulse-neon transition-all cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>
              <img 
                src={logo} 
                alt="TeleVerse Logo" 
                className="h-16 inline-block"
                rel="preload"
              />
            </span>
            {/* <span className="glitch" data-text="TeleVerse">TeleVerse</span>
            <span className="text-secondary ml-2">2025</span> */}
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 ml-auto">
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                onClick={() => {
                      if (item.href.startsWith('#')) {
                        const element = document.querySelector(item.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      } else {
                        window.location.href = item.href;
                      }
                    }}
                className="relative text-foreground hover:text-secondary transition-colors font-mono group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
              </motion.button>
            ))}
            <motion.button
              onClick={() => scrollToSection('#events')}
              className="cyber-button px-6 py-2 bg-primary text-primary-foreground font-cyber hover:bg-primary/80 neon-border"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
            Registration Closing Soon
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden text-secondary ml-auto"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 border-t border-secondary/20 pt-4 bg-background/95 backdrop-blur-lg"
            >
              <div className="flex flex-col space-y-4 pb-4">
                {navItems.map((item) => (
                  <motion.button
                    key={item.name}
                    onClick={() => {
                      if (item.href.startsWith('#')) {
                        const element = document.querySelector(item.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      } else {
                        window.location.href = item.href;
                      }
                    }}
                    className="text-left text-foreground hover:text-secondary transition-colors font-mono py-2 border-l-2 border-transparent hover:border-secondary pl-4"
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {'>'} {item.name}
                  </motion.button>
                ))}
                <motion.button
                  onClick={() => scrollToSection('#events')}
                  className="cyber-button px-6 py-3 bg-primary text-primary-foreground font-cyber hover:bg-primary/80 neon-border text-center"
                  whileTap={{ scale: 0.95 }}
                >
                  Registration Closing Soon
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};