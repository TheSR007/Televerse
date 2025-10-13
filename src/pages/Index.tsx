import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { VideoBackground } from '@/components/VideoBackground';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Header } from '@/components/Header';
import { Countdown } from '@/components/Countdown';
import { About } from '@/components/About';
import { EventHighlights } from '@/components/EventHiglights';
import { Events } from '@/components/Events';
import { AmbassadorProgram } from '@/components/AmbassadorProgram';
import { SectionDivider } from '@/components/SectionDivider';
import { Schedule } from '@/components/Schedule';
import { Team } from '@/components/Team';
import { Sponsors } from '@/components/Sponsors';
import { Highlights } from '@/components/Highlights';
import { Footer } from '@/components/Footer';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Prevent scroll during loading
    // if (isLoading) {
    //   document.body.style.overflow = 'hidden';
    // } else {
      document.body.style.overflow = 'auto';
    // }
  }, [isLoading]);

  return (
    <>
      {/* <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence> */}

      {/* {!isLoading && ( */}
        <div className="relative min-h-screen">
          <VideoBackground
            src="/logo.mp4"
            webmSrc="/logo.webm"
            opacity={0.2} // Adjust opacity as needed
            fallbackImage="/logo.webp"
            poster="/logo.webp"
          />

          {/* Cyber Grid Overlay - Make sure this is above the video */}
          <div className="fixed inset-0 cyber-grid opacity-10 pointer-events-none z-10" />
          
          {/* Gradient Overlay */}
          <div className="fixed inset-0 bg-gradient-to-b from-background/30 to-background/50 z-10" />
          
          {/* Main Content */}
          <div className="relative z-20"></div>
            <Header />
            
            <main>
              <Countdown />
              <About />
              <EventHighlights />
              <SectionDivider />
              <Events />
              <SectionDivider color="hsl(var(--cyber-pink))" />
              <AmbassadorProgram />
              <SectionDivider color="hsl(var(--cyber-yellow))" />
              <Schedule />
              <SectionDivider />
              {/* <Team /> */}
              <Sponsors />
              <SectionDivider />
              <Highlights />
            </main>

            <Footer />
        </div>
      {/* )} */}
    </>
  );
};

export default Index;
