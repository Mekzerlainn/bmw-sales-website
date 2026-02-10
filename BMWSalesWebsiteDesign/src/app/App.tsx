import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import VehicleShowcase from './components/VehicleShowcase';
import FeaturedModel from './components/FeaturedModel';
import Heritage from './components/Heritage';
import Technology from './components/Technology';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="relative bg-[#0A0A0A] text-white overflow-x-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navigation isScrolled={isScrolled} />
      <Hero />
      <VehicleShowcase />
      <FeaturedModel />
      <Heritage />
      <Technology />
      <Testimonials />
      <Footer />
      <ScrollToTop />
    </div>
  );
}