import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { Zap, Gauge, ArrowRight } from 'lucide-react';
import { useInView } from './hooks/useInView';

const vehicles = [
    {
        id: 1,
        name: 'BMW M4 Competition',
        category: 'Performans',
        price: '$74,700',
        image: 'https://images.unsplash.com/photo-1642327996185-812b0dca0e86?auto=format&fit=crop&q=80&w=1200',
        specs: {
            hp: '503 BG',
            speed: '3.8sn 0-100',
            efficiency: '9.8 Lt/100km',
        },
    },
    {
        id: 2,
        name: 'BMW 3 Serisi',
        category: 'Sedan',
        price: '$43,800',
        image: 'https://images.unsplash.com/photo-1698715316484-9fe6320606d6?auto=format&fit=crop&q=80&w=1200',
        specs: {
            hp: '255 BG',
            speed: '5.6sn 0-100',
            efficiency: '7.4 Lt/100km',
        },
    },
    {
        id: 3,
        name: 'BMW X5 xDrive',
        category: 'SUV',
        price: '$62,800',
        image: 'https://images.unsplash.com/photo-1615908397724-6dc711db34a7?auto=format&fit=crop&q=80&w=1200',
        specs: {
            hp: '335 BG',
            speed: '5.3sn 0-100',
            efficiency: '8.9 Lt/100km',
        },
    },
    {
        id: 4,
        name: 'BMW i4 eDrive40',
        category: 'Elektrikli',
        price: '$56,400',
        image: 'https://images.unsplash.com/photo-1663316265644-d54f76215a09?auto=format&fit=crop&q=80&w=1200',
        specs: {
            hp: '335 BG',
            speed: '5.5sn 0-100',
            efficiency: '484 km Menzil',
        },
    },
    {
        id: 5,
        name: 'BMW 5 Serisi',
        category: 'Sedan',
        price: '$57,200',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200',
        specs: {
            hp: '335 BG',
            speed: '5.1sn 0-100',
            efficiency: '7.8 Lt/100km',
        },
    },
    {
        id: 6,
        name: 'BMW X7 xDrive40i',
        category: 'SUV',
        price: '$77,850',
        image: 'https://images.unsplash.com/photo-1764458988314-5ce35e94bf63?auto=format&fit=crop&q=80&w=1200',
        specs: {
            hp: '375 BG',
            speed: '5.8sn 0-100',
            efficiency: '10.2 Lt/100km',
        },
    },
];

const filters = ['Tümü', 'Sedan', 'SUV', 'Performans', 'Elektrikli'];

export default function VehicleShowcase() {
    const [activeFilter, setActiveFilter] = useState('Tümü');
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef);

    const filteredVehicles =
        activeFilter === 'Tümü'
            ? vehicles
            : vehicles.filter((v) => v.category === activeFilter);

    return (
        <section id="models" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-20 bg-[#0A0A0A]">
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
                        MODELLERİMİZİ KEŞFEDİN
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
                        Yaşam tarzınız için mükemmel BMW'yi keşfedin. Dinamik sedanlardan çok yönlü SUV'lara ve heyecan verici performansa kadar.
                    </p>
                </motion.div>

                {/* Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-3 mb-16"
                >
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-8 py-3 border transition-all duration-300 ${activeFilter === filter
                                ? 'bg-[#0066B2] border-[#0066B2] text-white shadow-[0_0_20px_rgba(0,102,178,0.4)]'
                                : 'border-white/20 text-white/70 hover:border-[#0066B2] hover:text-white'
                                }`}
                            style={{
                                fontFamily: 'Montserrat, sans-serif',
                                fontWeight: 600,
                                fontSize: '13px',
                                letterSpacing: '0.1em',
                            }}
                        >
                            {filter.toUpperCase()}
                        </button>
                    ))}
                </motion.div>

                {/* Vehicle Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredVehicles.map((vehicle, index) => (
                        <motion.div
                            key={vehicle.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group relative bg-[#1C1C1C] overflow-hidden cursor-pointer"
                        >
                            {/* Image */}
                            <div className="relative h-[300px] overflow-hidden">
                                <motion.img
                                    src={vehicle.image}
                                    alt={vehicle.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent opacity-60" />

                                {/* Category Badge */}
                                <div className="absolute top-4 right-4 px-4 py-1.5 bg-black/60 backdrop-blur-sm border border-white/20">
                                    <span
                                        className="text-xs tracking-wider text-white"
                                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                                    >
                                        {vehicle.category.toUpperCase()}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3
                                    className="mb-2 group-hover:text-[#0066B2] transition-colors duration-300"
                                    style={{
                                        fontFamily: 'Montserrat, sans-serif',
                                        fontWeight: 700,
                                        fontSize: '24px',
                                        letterSpacing: '-0.01em',
                                    }}
                                >
                                    {vehicle.name}
                                </h3>

                                <p
                                    className="mb-6 text-[#C0C0C0]"
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontWeight: 400,
                                        fontSize: '18px',
                                    }}
                                >
                                    Başlangıç Fiyatı <span className="text-white">{vehicle.price}</span>
                                </p>

                                {/* Specs */}
                                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-white/10">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <Gauge size={16} className="text-[#0066B2]" />
                                            <span
                                                className="text-xs text-white/50"
                                                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
                                            >
                                                GÜÇ
                                            </span>
                                        </div>
                                        <p className="text-sm" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>
                                            {vehicle.specs.hp}
                                        </p>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <Zap size={16} className="text-[#0066B2]" />
                                            <span
                                                className="text-xs text-white/50"
                                                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
                                            >
                                                0-100
                                            </span>
                                        </div>
                                        <p className="text-sm" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>
                                            {vehicle.specs.speed}
                                        </p>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <div className="w-4 h-4 flex items-center justify-center">
                                                <div className="w-3 h-3 rounded-full border-2 border-[#0066B2]" />
                                            </div>
                                            <span
                                                className="text-xs text-white/50"
                                                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
                                            >
                                                {vehicle.category === 'Elektrikli' ? 'MENZİL' : 'TÜKETİM'}
                                            </span>
                                        </div>
                                        <p className="text-sm" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>
                                            {vehicle.specs.efficiency}
                                        </p>
                                    </div>
                                </div>

                                {/* CTA */}
                                <button className="w-full flex items-center justify-between px-6 py-3 border border-white/20 hover:border-[#0066B2] hover:bg-[#0066B2]/10 transition-all duration-300 group/btn">
                                    <span
                                        className="text-sm tracking-wider"
                                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                                    >
                                        İNCELE
                                    </span>
                                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                </button>
                            </div>

                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0066B2]/20 to-transparent" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
