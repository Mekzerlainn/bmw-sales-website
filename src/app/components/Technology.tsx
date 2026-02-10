import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { Battery, Wifi, Shield, Cpu } from 'lucide-react';
import { useInView } from './hooks/useInView';

const features = [
    {
        id: 1,
        title: 'Elektrikli Mobilite',
        description: 'Beşinci nesil eDrive teknolojisi ile güç, daha uzun menzil ve üstün verimlilik, emisyonsuz sürüş keyfiyle buluşuyor.',
        image: '/images/tech-1.jpg',
        icon: Battery,
    },
    {
        id: 2,
        title: 'Otonom Sürüş',
        description: 'Gelişmiş sürücü destek sistemleri ve otomatik park özellikleri, güvenliği lüks bir konfora dönüştürüyor.',
        image: '/images/tech-2.jpg',
        icon: Wifi,
    },
    {
        id: 3,
        title: 'Connected Drive',
        description: 'Aracınız dijital hayatınızın bir parçası oluyor. Akıllı sesli asistan, uzaktan yazılım güncellemeleri ve daha fazlası.',
        image: '/images/tech-3.jpg',
        icon: Cpu,
    },
    {
        id: 4,
        title: 'Akıllı Güvenlik',
        description: '360° sensörler ve yapay zeka destekli güvenlik protokolleri ile siz ve sevdikleriniz her zaman güvende.',
        image: '/images/tech-4.jpg',
        icon: Shield,
    },
];

export default function Technology() {
    const [activeTab, setActiveTab] = useState(features[0]);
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
                    className="text-center mb-20"
                >
                    <h2
                        className="mb-6 font-bold"
                        style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontSize: 'clamp(36px, 5vw, 64px)',
                            letterSpacing: '-0.02em',
                        }}
                    >
                        MERKEZİNDE <span className="text-[#0066B2]">İNOVASYON</span>
                    </h2>
                    <p className="text-white/70 max-w-2xl mx-auto text-lg">
                        Otomotiv teknolojisinin geleceğine bugün öncülük ediyoruz. Sadece bir araç değil, akıllı bir yol arkadaşı.
                    </p>
                </motion.div>

                {/* Tab Navigation */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
                >
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <button
                                key={feature.id}
                                onClick={() => setActiveTab(feature)}
                                className={`group p-6 border transition-all duration-300 ${activeTab.id === feature.id
                                    ? 'bg-[#0066B2] border-[#0066B2] shadow-[0_0_30px_rgba(0,102,178,0.4)]'
                                    : 'bg-[#1C1C1C] border-white/10 hover:border-[#0066B2]/50'
                                    }`}
                            >
                                <div className="flex flex-col items-center text-center">
                                    <div
                                        className={`w-12 h-12 flex items-center justify-center mb-3 transition-colors duration-300 ${activeTab.id === feature.id ? 'bg-white/20' : 'bg-[#0066B2]/10'
                                            }`}
                                    >
                                        <Icon
                                            size={24}
                                            className={activeTab.id === feature.id ? 'text-white' : 'text-[#0066B2]'}
                                        />
                                    </div>
                                    <p
                                        className={`transition-colors duration-300 ${activeTab.id === feature.id ? 'text-white' : 'text-white/70 group-hover:text-white'
                                            }`}
                                        style={{
                                            fontFamily: 'Montserrat, sans-serif',
                                            fontWeight: 600,
                                            fontSize: '14px',
                                            letterSpacing: '0.05em',
                                        }}
                                    >
                                        {feature.title.toUpperCase()}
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

                        {/* Features List - Removed as per new data structure */}
                        <div className="space-y-4">
                            {/* Feature list removed */}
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
