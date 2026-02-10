import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { Check, Zap, Shield, Cpu, ArrowRight, Gauge, Smartphone, Star } from 'lucide-react';
import { useInView } from './hooks/useInView';

const colors = [
    { name: 'Alpine White', hex: '#F5F5F5', image: 'https://images.unsplash.com/photo-1698715316484-9fe6320606d6?auto=format&fit=crop&q=80&w=1200' },
    { name: 'Alp Beyazı', hex: '#FFFFFF', price: 'Standart' },
    { name: 'Safir Siyah', hex: '#000000', price: '+ $550' },
    { name: 'Portimao Mavisi', hex: '#0033CC', price: '+ $550' },
    { name: 'Toronto Kırmızısı', hex: '#CC0000', price: '+ $550' },
];

const features = [
    {
        title: 'Performans',
        icon: Gauge,
        description: 'M TwinPower Turbo 6 silindirli motor, 503 beygir gücü ile nefes kesici bir hızlanma sağlar.',
    },
    {
        title: 'Teknoloji',
        icon: Smartphone,
        description: 'BMW Kavisli Ekran ve iDrive 8 Sistemi ile en son araç içi teknolojiyi deneyimleyin.',
    },
    {
        title: 'İç Mekan',
        icon: Star,
        description: 'M Karbon Kova Koltuklar ve birinci sınıf Merino deri döşeme ile yarış pisti hissini yaşayın.',
    },
];

// Removed 'views' array as it's no longer used in the new structure

export default function FeaturedModel() {
    const [selectedColor, setSelectedColor] = useState(colors[0]);
    // Removed activeView and rotation states as they are not used in the new structure
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef);

    return (
        <section id="features" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-20 bg-gradient-to-b from-[#0A0A0A] to-[#111111]">
            {/* Background Gradient - Removed as per new section className */}

            <div className="max-w-[1440px] mx-auto">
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
                        BMW'NİZİ TASARLAYIN
                    </h2>
                    <p
                        className="text-white/70 max-w-[600px] mx-auto"
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '18px',
                            lineHeight: 1.6,
                        }}
                    >
                        Eşsiz renk seçenekleri, jantlar ve iç mekan döşemeleri arasından seçiminizi yaparak hayalinizdeki BMW'yi oluşturun.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Car Preview */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* View Tabs - Removed */}

                        {/* Vehicle Image */}
                        <div className="aspect-[16/9] relative overflow-hidden rounded-lg shadow-2xl">
                            <motion.img
                                key={selectedColor.name}
                                src="/images/m4-competition.jpg"
                                alt="BMW M4"
                                className="w-full h-full object-cover"
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                            />
                            {/* Overlay for Color Tinting (Simulated) */}
                            <div
                                className="absolute inset-0 mix-blend-overlay opacity-30 transition-colors duration-500"
                                style={{ backgroundColor: selectedColor.hex }}
                            />

                            {/* 360 Rotation Indicator - Removed */}
                        </div>

                        {/* Color Selector */}

                        {/* Color Selector */}
                        <div className="mt-8">
                            <p
                                className="mb-4 text-white/70"
                                style={{
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 600,
                                    fontSize: '12px',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                DIŞ RENK SEÇENEKLERİ
                            </p>
                            <div className="flex gap-3">
                                {colors.map((color) => (
                                    <button
                                        key={color.name}
                                        onClick={() => setSelectedColor(color)}
                                        className="group relative"
                                    >
                                        <div
                                            className={`w-12 h-12 rounded-full border-2 transition-all duration-300 ${selectedColor.name === color.name
                                                ? 'border-[#0066B2] shadow-[0_0_20px_rgba(0,102,178,0.5)]'
                                                : 'border-white/20 hover:border-white/50'
                                                }`}
                                            style={{ backgroundColor: color.hex }}
                                        >
                                            {selectedColor.name === color.name && (
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <Check size={20} className="text-black drop-shadow-md" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-black/90 backdrop-blur-sm text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                                            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}>
                                            {color.name}
                                        </div>
                                    </button>
                                ))}
                            </div>
                            <p
                                className="mt-3 text-white"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px' }}
                            >
                                {selectedColor.name}
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Side - Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="lg:col-span-2"
                    >
                        <div className="bg-[#1C1C1C] p-8 border border-white/10">
                            <h3
                                className="mb-2"
                                style={{
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 700,
                                    fontSize: '32px',
                                    letterSpacing: '-0.01em',
                                }}
                            >
                                BMW M4 Competition
                            </h3>

                            <p
                                className="mb-8 text-[#C0C0C0]"
                                style={{ fontFamily: 'Inter, sans-serif', fontSize: '20px', fontWeight: 600 }}
                            >
                                Starting at <span className="text-white">$74,700</span>
                            </p>

                            {/* Key Features */}
                            <div className="space-y-6 mb-8">
                                {features.map((feature, index) => {
                                    const Icon = feature.icon;
                                    return (
                                        <div key={index} className="flex gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-[#0066B2]/10 border border-[#0066B2]/30">
                                                <Icon size={24} className="text-[#0066B2]" />
                                            </div>
                                            <div>
                                                <h4
                                                    className="mb-1"
                                                    style={{
                                                        fontFamily: 'Montserrat, sans-serif',
                                                        fontWeight: 600,
                                                        fontSize: '16px',
                                                    }}
                                                >
                                                    {feature.title}
                                                </h4>
                                                <p
                                                    className="text-white/60 text-sm"
                                                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
                                                >
                                                    {feature.description}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Performance Stats */}
                            <div className="grid grid-cols-3 gap-4 py-6 mb-8 border-t border-b border-white/10">
                                <div className="text-center">
                                    <p
                                        className="mb-1 text-[#0066B2]"
                                        style={{
                                            fontFamily: 'Montserrat, sans-serif',
                                            fontWeight: 700,
                                            fontSize: '28px',
                                        }}
                                    >
                                        503
                                    </p>
                                    <p
                                        className="text-xs text-white/50"
                                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
                                    >
                                        HORSEPOWER
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p
                                        className="mb-1 text-[#0066B2]"
                                        style={{
                                            fontFamily: 'Montserrat, sans-serif',
                                            fontWeight: 700,
                                            fontSize: '28px',
                                        }}
                                    >
                                        3.8s
                                    </p>
                                    <p
                                        className="text-xs text-white/50"
                                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
                                    >
                                        0-60 MPH
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p
                                        className="mb-1 text-[#0066B2]"
                                        style={{
                                            fontFamily: 'Montserrat, sans-serif',
                                            fontWeight: 700,
                                            fontSize: '28px',
                                        }}
                                    >
                                        180
                                    </p>
                                    <p
                                        className="text-xs text-white/50"
                                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
                                    >
                                        TOP SPEED
                                    </p>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col gap-3">
                                <button className="w-full flex items-center justify-between px-6 py-4 bg-[#0066B2] text-white hover:bg-[#0052A3] hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(0,102,178,0.5)]">
                                    <span
                                        style={{
                                            fontFamily: 'Montserrat, sans-serif',
                                            fontWeight: 700,
                                            fontSize: '14px',
                                            letterSpacing: '0.1em',
                                        }}
                                    >
                                        BUILD & PRICE
                                    </span>
                                    <ArrowRight size={20} />
                                </button>
                                <button className="w-full px-6 py-4 border border-white/20 text-white hover:border-[#0066B2] hover:bg-[#0066B2]/10 transition-all duration-300">
                                    <span
                                        style={{
                                            fontFamily: 'Montserrat, sans-serif',
                                            fontWeight: 700,
                                            fontSize: '14px',
                                            letterSpacing: '0.1em',
                                        }}
                                    >
                                        SCHEDULE TEST DRIVE
                                    </span>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div >
        </section >
    );
}
