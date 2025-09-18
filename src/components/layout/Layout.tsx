import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-black via-cyber-black2 to-cyber-black">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}