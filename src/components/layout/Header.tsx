'use client';

import Link from 'next/link';

export default function Header() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-cyber-black/70 backdrop-blur-md border-b border-cyber-cyan/30">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-pink">
          TeleVerse 2025
        </Link>
        <nav className="hidden md:flex space-x-8">
          <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="text-cyber-white hover-text-cyber-cyan transition-colors">About</a>
          <a href="#schedule" onClick={(e) => handleScroll(e, 'schedule')} className="text-cyber-white hover-text-cyber-cyan transition-colors">Schedule</a>
          <a href="#sponsors" onClick={(e) => handleScroll(e, 'sponsors')} className="text-cyber-white hover-text-cyber-cyan transition-colors">Sponsors</a>
          <a href="#team" onClick={(e) => handleScroll(e, 'team')} className="text-cyber-white hover-text-cyber-cyan transition-colors">Team</a>
          <a href="#highlights" onClick={(e) => handleScroll(e, 'highlights')} className="text-cyber-white hover-text-cyber-cyan transition-colors">Highlights</a>
        </nav>
      </div>
    </header>
  );
}