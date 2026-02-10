import { useState, useEffect } from 'react';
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
    const [isLoading, setIsLoading] = useState(true);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

            {!isLoading && (
                <div className="bg-[#0A0A0A] text-white">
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
            )}
        </>
    );
}
