import Layout from '@/components/layout/Layout';
import About from '@/components/sections/About';
import Schedule from '@/components/sections/Schedule';
import Sponsors from '@/components/sections/Sponsors';
import Team from '@/components/sections/Team';
import Highlights from '@/components/sections/Highlights';
import Countdown from '@/components/sections/Countdown';

export default function Home() {
  return (
    <Layout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="relative py-32 px-4 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyber-black/70 to-cyber-pink2/70 z-0"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-cyber-cyan animate-glow">
              TeleVerse <span className="text-cyber-pink">2025</span>
            </h1>
            <p className="text-xl md:text-2xl text-cyber-yellow mb-10 max-w-2xl mx-auto">
              Join us for the most anticipated ETE Day event of the year. Innovation, technology, and fun combined.
            </p>
          </div>
        </section>

        <Countdown />
        <About />
        <Schedule />
        <Highlights />
        <Sponsors />
        <Team />
      </div>
    </Layout>
  );
}