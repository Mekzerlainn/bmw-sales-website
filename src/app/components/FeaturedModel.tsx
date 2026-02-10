import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { Check, Zap, Shield, Cpu, ArrowRight } from 'lucide-react';
import { useInView } from './hooks/useInView';

const colors = [
    { name: 'Alpine White', hex: '#F5F5F5', image: 'https://images.unsplash.com/photo-1698715316484-9fe6320606d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjAzJTIwc2VyaWVzJTIwc2VkYW58ZW58MXx8fHwxNzcwNjU0MDI2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Black Sapphire', hex: '#0A0A0A', image: 'https://images.unsplash.com/photo-1642327996185-812b0dca0e86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBNJTIwcGVyZm9ybWFuY2UlMjBjb3VwZXxlbnwxfHx8fDE3NzA2NTQwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Portimao Blue', hex: '#0066B2', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBzcG9ydHMlMjBjYXIlMjBkcml2aW5nJTIwcm9hZHxlbnwxfHx8fDE3NzA2NTQwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Melbourne Red', hex: '#A31621', image: 'https://images.unsplash.com/photo-1764739686083-cd119b7c7db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBsdXh1cnklMjBjYXIlMjBmcm9udCUyMGdyaWxsZSUyMGhlYWRsaWdodHN8ZW58MXx8fHwxNzcwNjU0MDIyfDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Brooklyn Grey', hex: '#6B7280', image: 'https://images.unsplash.com/photo-1615908397724-6dc711db34a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBYNSUyMFNVViUyMGx1eHVyeXxlbnwxfHx8fDE3NzA1NTA4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080' },
];

const features = [
    {
        icon: Zap,
        title: 'M TwinPower Turbo',
        description: 'High-performance engine delivering exceptional power and efficiency',
    },
    {
        icon: Shield,
        title: 'Advanced Safety',
        description: 'Comprehensive suite of driver assistance and safety technologies',
    },
    {
        icon: Cpu,
        title: 'BMW Live Cockpit',
        description: 'Cutting-edge digital displays and intelligent driver interface',
    },
];

const views = ['Exterior', 'Interior', 'Performance'];

export default function FeaturedModel() {
    const [selectedColor, setSelectedColor] = useState(colors[0]);
    const [activeView, setActiveView] = useState('Exterior');
    const [rotation, setRotation] = useState(0);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef);

    return (
        <section ref={sectionRef} className="py-24 md:py-32 px-6 md:px-20 bg-[#0A0A0A] relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#0066B2]/10 blur-[120px] rounded-full" />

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
                        CONFIGURE YOUR BMW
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
                        Personalize every detail to create your perfect driving machine
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
                    {/* Left Side - Image and Views */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-3"
                    >
                        {/* View Tabs */}
                        <div className="flex gap-2 mb-6">
                            {views.map((view) => (
                                <button
                                    key={view}
                                    onClick={() => setActiveView(view)}
                                    className={`px-6 py-2 transition-all duration-300 ${activeView === view
                                            ? 'bg-[#0066B2] text-white'
                                            : 'bg-[#1C1C1C] text-white/50 hover:text-white'
                                        }`}
                                    style={{
                                        fontFamily: 'Montserrat, sans-serif',
                                        fontWeight: 600,
                                        fontSize: '12px',
                                        letterSpacing: '0.1em',
                                    }}
                                >
                                    {view.toUpperCase()}
                                </button>
                            ))}
                        </div>

                        {/* Vehicle Image */}
                        <div className="relative aspect-[16/10] bg-[#1C1C1C] rounded-sm overflow-hidden group">
                            <motion.img
                                key={selectedColor.name}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                src={selectedColor.image}
                                alt={`BMW in ${selectedColor.name}`}
                                className="w-full h-full object-cover"
                            />

                            {/* 360 Rotation Indicator */}
                            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                                <div className="flex items-center gap-3 px-4 py-2 bg-black/60 backdrop-blur-sm border border-white/20">
                                    <div className="flex gap-1">
                                        {[...Array(8)].map((_, i) => (
                                            <div
                                                key={i}
                                                className={`w-1 h-1 rounded-full transition-all duration-300 ${i === Math.floor(rotation / 45) ? 'bg-[#0066B2] w-6' : 'bg-white/30'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span
                                        className="text-xs text-white"
                                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                                    >
                                        360° VIEW
                                    </span>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setRotation((rotation - 45 + 360) % 360)}
                                        className="w-10 h-10 flex items-center justify-center bg-black/60 backdrop-blur-sm border border-white/20 hover:bg-[#0066B2] hover:border-[#0066B2] transition-all duration-300"
                                    >
                                        <span className="text-white text-lg">←</span>
                                    </button>
                                    <button
                                        onClick={() => setRotation((rotation + 45) % 360)}
                                        className="w-10 h-10 flex items-center justify-center bg-black/60 backdrop-blur-sm border border-white/20 hover:bg-[#0066B2] hover:border-[#0066B2] transition-all duration-300"
                                    >
                                        <span className="text-white text-lg">→</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Color Selector */}
                        <div className="mt-6">
                            <p
                                className="mb-4 text-white/70"
                                style={{
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 600,
                                    fontSize: '12px',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                EXTERIOR COLOR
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
                                                    <Check size={20} className="text-white drop-shadow-lg" />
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
            </div>
        </section>
    );
}
