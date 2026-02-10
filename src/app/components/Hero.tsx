import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });

    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    return (
        <section ref={heroRef} className="relative h-screen overflow-hidden">
            {/* Background Video with Parallax */}
            <motion.div
                style={{ scale, opacity }}
                className="absolute inset-0"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80 z-10" />
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="/videos/hero-video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </motion.div>

            {/* Hero Content */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center px-6 md:px-20">
                <div className="max-w-[1200px] mx-auto text-center">
                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="text-white text-center mb-6 drop-shadow-2xl"
                        style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 900,
                            fontSize: 'clamp(40px, 8vw, 120px)',
                            letterSpacing: '-0.02em',
                            lineHeight: 0.9,
                        }}
                    >
                        GERÇEK SÜRÜŞ <br /> KEYFİ
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="text-white text-center mb-12 max-w-xl mx-auto drop-shadow-lg"
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: 'clamp(16px, 2vw, 24px)',
                            letterSpacing: '0.05em',
                        }}
                    >
                        Alman mühendisliği ile yeniden tanımlanan lüksü, performansı ve inovasyonu deneyimleyin.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="flex flex-col md:flex-row gap-6 items-center"
                    >
                        <button className="px-8 py-4 bg-[#0066B2] text-white rounded-none hover:bg-[#0052A3] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,102,178,0.5)]">
                            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.1em' }}>
                                MODELLERİ KEŞFET
                            </span>
                        </button>
                        <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-none hover:bg-white hover:text-black transition-all duration-300">
                            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.1em' }}>
                                BMW'NİZİ TASARLAYIN
                            </span>
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            >
                <span
                    className="text-xs tracking-widest text-white/70"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
                >
                    SCROLL
                </span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <ChevronDown size={24} className="text-white/70" />
                </motion.div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
        </section>
    );
}
