import { motion } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { Award, Globe, Users, TrendingUp } from 'lucide-react';
import { useInView } from './hooks/useInView';

const milestones = [
    { year: '1916', event: 'BMW Founded', description: 'Bayerische Motoren Werke established in Munich' },
    { year: '1972', event: 'M Division', description: 'BMW M GmbH created for high-performance vehicles' },
    { year: '2013', event: 'Electric Era', description: 'Launch of the revolutionary BMW i3' },
    { year: '2026', event: 'Innovation', description: 'Leading sustainable luxury mobility' },
];

const stats = [
    { icon: TrendingUp, value: 108, suffix: '+', label: 'Years of Excellence', duration: 2000 },
    { icon: Globe, value: 140, suffix: '+', label: 'Countries Worldwide', duration: 2200 },
    { icon: Award, value: 2500, suffix: '+', label: 'Awards Won', duration: 2500 },
    { icon: Users, value: 98, suffix: '%', label: 'Customer Satisfaction', duration: 1800 },
];

export default function Heritage() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (isInView && !hasAnimated) {
            setHasAnimated(true);
        }
    }, [isInView, hasAnimated]);

    return (
        <section ref={sectionRef} className="py-24 md:py-32 px-6 md:px-20 bg-[#1C1C1C] relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-full h-full"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255,255,255,0.03) 50px, rgba(255,255,255,0.03) 51px)',
                    }}
                />
            </div>

            <div className="max-w-[1440px] mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2
                        className="mb-4"
                        style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 700,
                            fontSize: 'clamp(36px, 5vw, 64px)',
                            letterSpacing: '-0.01em',
                        }}
                    >
                        A LEGACY OF EXCELLENCE
                    </h2>
                    <p
                        className="text-white/70 max-w-[700px] mx-auto"
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '18px',
                            lineHeight: 1.6,
                        }}
                    >
                        For over a century, BMW has been at the forefront of automotive innovation,
                        crafting vehicles that perfectly balance performance, luxury, and technology.
                    </p>
                </motion.div>

                {/* Statistics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="flex justify-center mb-4">
                                    <div className="w-16 h-16 flex items-center justify-center bg-[#0066B2]/10 border border-[#0066B2]/30">
                                        <Icon size={32} className="text-[#0066B2]" />
                                    </div>
                                </div>
                                <AnimatedCounter
                                    value={stat.value}
                                    suffix={stat.suffix}
                                    duration={stat.duration}
                                    isInView={hasAnimated}
                                />
                                <p
                                    className="text-white/60 mt-2"
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontWeight: 400,
                                        fontSize: '14px',
                                    }}
                                >
                                    {stat.label}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#0066B2] to-transparent hidden lg:block" />

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-4">
                        {milestones.map((milestone, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                                className="relative pt-12 text-center"
                            >
                                {/* Dot */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#0066B2] rounded-full border-4 border-[#1C1C1C] shadow-[0_0_20px_rgba(0,102,178,0.5)] hidden lg:block" />

                                {/* Year */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={isInView ? { scale: 1 } : {}}
                                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1, type: 'spring' }}
                                    className="inline-block px-6 py-2 bg-[#0066B2] mb-4"
                                >
                                    <span
                                        style={{
                                            fontFamily: 'Montserrat, sans-serif',
                                            fontWeight: 700,
                                            fontSize: '20px',
                                            letterSpacing: '0.05em',
                                        }}
                                    >
                                        {milestone.year}
                                    </span>
                                </motion.div>

                                {/* Event */}
                                <h3
                                    className="mb-2"
                                    style={{
                                        fontFamily: 'Montserrat, sans-serif',
                                        fontWeight: 600,
                                        fontSize: '20px',
                                    }}
                                >
                                    {milestone.event}
                                </h3>

                                {/* Description */}
                                <p
                                    className="text-white/60"
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontWeight: 400,
                                        fontSize: '14px',
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {milestone.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Brand Values */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {['Innovation', 'Performance', 'Sustainability', 'Luxury'].map((value, index) => (
                        <div
                            key={value}
                            className="group relative p-8 bg-[#0A0A0A] border border-white/10 hover:border-[#0066B2] transition-all duration-300 overflow-hidden"
                        >
                            <div className="relative z-10">
                                <p
                                    className="text-center group-hover:text-[#0066B2] transition-colors duration-300"
                                    style={{
                                        fontFamily: 'Montserrat, sans-serif',
                                        fontWeight: 700,
                                        fontSize: '18px',
                                        letterSpacing: '0.05em',
                                    }}
                                >
                                    {value.toUpperCase()}
                                </p>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0066B2]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// Animated Counter Component
function AnimatedCounter({ value, suffix, duration, isInView }: { value: number; suffix: string; duration: number; isInView: boolean }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        const startTime = Date.now();
        const endTime = startTime + duration;

        const updateCount = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);
            const easeOutQuad = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.floor(easeOutQuad * value);

            setCount(currentCount);

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                setCount(value);
            }
        };

        requestAnimationFrame(updateCount);
    }, [value, duration, isInView]);

    return (
        <p
            style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                fontSize: '48px',
                color: '#0066B2',
            }}
        >
            {count}{suffix}
        </p>
    );
}
