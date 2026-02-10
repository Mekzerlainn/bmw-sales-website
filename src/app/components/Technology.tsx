import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { Zap, Wifi, Shield, Cpu } from 'lucide-react';
import { useInView } from './hooks/useInView';

const technologies = [
    {
        id: 'electric',
        title: 'Electric Mobility',
        icon: Zap,
        description: 'Zero-emission driving without compromise',
        features: [
            'Up to 301 miles of range',
            'Fast charging in 31 minutes',
            'Instant torque delivery',
            'Regenerative braking system',
        ],
        image: 'https://images.unsplash.com/photo-1663316265644-d54f76215a09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBlbGVjdHJpYyUyMGk0JTIwdmVoaWNsZXxlbnwxfHx8fDE3NzA2NTQwMjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: 'autonomous',
        title: 'Autonomous Driving',
        icon: Cpu,
        description: 'Advanced driver assistance for ultimate safety',
        features: [
            'Adaptive cruise control',
            'Lane keeping assistance',
            'Automated parking assistant',
            'Traffic jam assistance',
        ],
        image: 'https://images.unsplash.com/photo-1547731269-e4073e054f12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBpbnRlcmlvciUyMGRhc2hib2FyZCUyMGx1eHVyeXxlbnwxfHx8fDE3NzA2MjMxNTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: 'connected',
        title: 'ConnectedDrive',
        icon: Wifi,
        description: 'Seamlessly integrated digital services',
        features: [
            'Real-time traffic information',
            'Remote vehicle access',
            'Concierge services',
            'Over-the-air updates',
        ],
        image: 'https://images.unsplash.com/photo-1764458988314-5ce35e94bf63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBzaG93cm9vbSUyMGRpc3BsYXl8ZW58MXx8fHwxNzcwNTQ1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: 'safety',
        title: 'Safety Systems',
        icon: Shield,
        description: 'Comprehensive protection technologies',
        features: [
            'Collision warning system',
            'Pedestrian detection',
            'Blind spot monitoring',
            'Night vision assistance',
        ],
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBzcG9ydHMlMjBjYXIlMjBkcml2aW5nJTIwcm9hZHxlbnwxfHx8fDE3NzA2NTQwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
];

export default function Technology() {
    const [activeTab, setActiveTab] = useState(technologies[0]);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef);

    return (
        <section id="innovation" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-20 bg-[#0A0A0A] relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[#00D4FF]/10 blur-[120px] rounded-full -translate-y-1/2" />
            <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-[#0066B2]/10 blur-[120px] rounded-full -translate-y-1/2" />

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
                        INNOVATION IN MOTION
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
                        Cutting-edge technology that transforms every journey into an extraordinary experience
                    </p>
                </motion.div>

                {/* Tab Navigation */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
                >
                    {technologies.map((tech) => {
                        const Icon = tech.icon;
                        return (
                            <button
                                key={tech.id}
                                onClick={() => setActiveTab(tech)}
                                className={`group p-6 border transition-all duration-300 ${activeTab.id === tech.id
                                        ? 'bg-[#0066B2] border-[#0066B2] shadow-[0_0_30px_rgba(0,102,178,0.4)]'
                                        : 'bg-[#1C1C1C] border-white/10 hover:border-[#0066B2]/50'
                                    }`}
                            >
                                <div className="flex flex-col items-center text-center">
                                    <div
                                        className={`w-12 h-12 flex items-center justify-center mb-3 transition-colors duration-300 ${activeTab.id === tech.id ? 'bg-white/20' : 'bg-[#0066B2]/10'
                                            }`}
                                    >
                                        <Icon
                                            size={24}
                                            className={activeTab.id === tech.id ? 'text-white' : 'text-[#0066B2]'}
                                        />
                                    </div>
                                    <p
                                        className={`transition-colors duration-300 ${activeTab.id === tech.id ? 'text-white' : 'text-white/70 group-hover:text-white'
                                            }`}
                                        style={{
                                            fontFamily: 'Montserrat, sans-serif',
                                            fontWeight: 600,
                                            fontSize: '14px',
                                            letterSpacing: '0.05em',
                                        }}
                                    >
                                        {tech.title.toUpperCase()}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </motion.div>

                {/* Content Area */}
                <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                >
                    {/* Image */}
                    <div className="relative aspect-[4/3] bg-[#1C1C1C] overflow-hidden order-2 lg:order-1">
                        <motion.img
                            key={activeTab.id}
                            initial={{ scale: 1.1, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            src={activeTab.image}
                            alt={activeTab.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                        {/* Floating Badge */}
                        <div className="absolute bottom-6 left-6 px-6 py-3 bg-[#0066B2] backdrop-blur-sm">
                            <span
                                style={{
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 700,
                                    fontSize: '14px',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                {activeTab.title.toUpperCase()}
                            </span>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="order-1 lg:order-2">
                        <h3
                            className="mb-4"
                            style={{
                                fontFamily: 'Montserrat, sans-serif',
                                fontWeight: 700,
                                fontSize: 'clamp(28px, 4vw, 40px)',
                                letterSpacing: '-0.01em',
                            }}
                        >
                            {activeTab.title}
                        </h3>

                        <p
                            className="mb-8 text-white/70"
                            style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 300,
                                fontSize: '18px',
                                lineHeight: 1.7,
                            }}
                        >
                            {activeTab.description}
                        </p>

                        {/* Features List */}
                        <div className="space-y-4">
                            {activeTab.features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="flex items-start gap-4"
                                >
                                    <div className="flex-shrink-0 w-1.5 h-1.5 mt-2 bg-[#0066B2]" />
                                    <p
                                        className="text-white/80"
                                        style={{
                                            fontFamily: 'Inter, sans-serif',
                                            fontWeight: 400,
                                            fontSize: '16px',
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        {feature}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA */}
                        <button className="mt-10 px-10 py-4 border-2 border-[#0066B2] text-white hover:bg-[#0066B2] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,102,178,0.4)]">
                            <span
                                style={{
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 700,
                                    fontSize: '14px',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                LEARN MORE
                            </span>
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
