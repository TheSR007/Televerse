import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { VideoBackground } from '@/components/VideoBackground';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Header } from '@/components/Header';
import { Countdown } from '@/components/Countdown';
import { About } from '@/components/About';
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
          {/* Cyber Grid Background */}
          <div className="fixed inset-0 cyber-grid opacity-5 pointer-events-none" />
          <VideoBackground
            src="/logo.mp4"
            webmSrc="/logo.webm"
            opacity={0.1} // Adjust opacity as needed
            fallbackImage="/fallback.jpg"
            poster="/poster.jpg"
          />
          {/* Main Content */}
          <Header />
          
          <main>
            <Countdown />
            {/* <About />
            <Schedule />
            <Team />
            <Sponsors />
            <Highlights /> */}
          </main>

          <Footer />
        </div>
      {/* )} */}
    </>
  );
};

export default Index;
