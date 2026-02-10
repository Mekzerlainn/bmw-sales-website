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
            {/* Background Image with Parallax */}
            <motion.div
                style={{ scale, opacity }}
                className="absolute inset-0"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1764739686083-cd119b7c7db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBsdXh1cnklMjBjYXIlMjBmcm9udCUyMGdyaWxsZSUyMGhlYWRsaWdodHN8ZW58MXx8fHwxNzcwNjU0MDIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="BMW Luxury Vehicle"
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* Hero Content */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center px-6 md:px-20">
                <div className="max-w-[1200px] mx-auto text-center">
                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
                        className="mb-6"
                        style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 800,
                            fontSize: 'clamp(48px, 8vw, 96px)',
                            letterSpacing: '-0.02em',
                            lineHeight: 1.1,
                        }}
                    >
                        THE ULTIMATE
                        <br />
                        DRIVING MACHINE
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
                        className="mb-12 text-white/90 max-w-[700px] mx-auto"
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: 'clamp(18px, 2vw, 28px)',
                            letterSpacing: '0.01em',
                            lineHeight: 1.6,
                        }}
                    >
                        Experience luxury redefined through German engineering excellence
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.5, ease: 'easeOut' }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <button
                            className="group relative px-10 py-4 bg-white text-black overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] min-w-[200px]"
                            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '14px', letterSpacing: '0.1em' }}
                        >
                            <span className="relative z-10">EXPLORE MODELS</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-[#0066B2] to-[#00D4FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <span className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white absolute inset-0 flex items-center justify-center">
                                EXPLORE MODELS
                            </span>
                        </button>

                        <button
                            className="group px-10 py-4 border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 min-w-[200px]"
                            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '14px', letterSpacing: '0.1em' }}
                        >
                            BUILD YOUR BMW
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2, repeat: Infinity, repeatType: 'reverse' }}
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
