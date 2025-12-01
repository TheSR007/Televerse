"use client";

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { VideoBackground } from '@/components/VideoBackground';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Header } from '@/components/Header';
import { Countdown } from '@/components/Countdown';
import { About } from '@/components/About';
import { Events } from '@/components/Events';
import { AmbassadorProgram } from '@/components/AmbassadorProgram';
import { SectionDivider } from '@/components/SectionDivider';
import { Schedule } from '@/components/Schedule';
import { Team } from '@/components/Team';
import { Sponsors } from '@/components/Sponsors';
import { ClubPartners, MediaPartners, PhotoGraphyPartners } from '@/components/Partners';
import { Memories } from '@/components/Memories';
import { Footer } from '@/components/Footer';
import { useIsMobile } from "@/hooks/use-mobile";

const Index = () => {
  const isMobile = useIsMobile();
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Prevent scroll during loading
    // if (isLoading) {
    //   document.body.style.overflow = 'hidden';
    // } else {
      document.body.style.overflow = 'auto';
    // }
  }, [isLoading]);

  useEffect(() => {
    if (isMobile) {
      const setVH = () => {
        const vh = window.innerHeight;
        document.documentElement.style.setProperty('--mobile-vh', `${vh}px`);
      };
      
      setVH();
      window.addEventListener('load', setVH);
      
      return () => {
        window.removeEventListener('load', setVH);
      };
    }
  }, [isMobile]);

  return (
    <>
      {/* <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence> */}

      {/* {!isLoading && ( */}
      <div className="min-h-screen bg-black relative overflow-hidden">
          {/* Background Section */}
          <div className="relative min-h-screen">
            {isMobile ? (
              // Static image for mobile
              <img 
                src="/poster.webp" 
                alt="Background"
                className="fixed top-0 left-0 z-0 object-contain opacity-20"
                style={{
                  width: '100vw',
                  height: 'var(--mobile-vh, 100vh)',
                  minWidth: '100vw',
                  minHeight: 'var(--mobile-vh, 100vh)',
                }}
              />
            ) : (
              // Video for desktop
              <VideoBackground
                src="/logo.mp4"
                webmSrc="/logo.webm"
                opacity={0.2}
                fallbackImage="/poster.webp"
                poster="/poster.webp"
              />
            )}

          {/* Cyber Grid Overlay - Make sure this is above the video */}
          {/* <div className="fixed inset-0 cyber-grid opacity-10 pointer-events-none z-10" /> */}
          
          {/* Gradient Overlay */}
          {/* <div className="fixed inset-0 bg-gradient-to-b from-background/30 to-background/50 z-10" /> */}
          
          {/* Main Content */}
          <div className="relative z-10"></div>
            <Header />
            
            <main>
              <Countdown />
              <About />
              <SectionDivider />
              <Events />
              <SectionDivider color="hsl(var(--cyber-yellow))" />
              <Schedule />
              <SectionDivider color="hsl(var(--cyber-pink))" />
              {/* <Team /> */}
              <Sponsors />
              <ClubPartners />
              <MediaPartners />
              <PhotoGraphyPartners />
              <AmbassadorProgram />
              <SectionDivider />
              <Memories />
            </main>

            <Footer />
        </div>
      {/* )} */}
      </div>
    </>
  );
};

export default Index;
