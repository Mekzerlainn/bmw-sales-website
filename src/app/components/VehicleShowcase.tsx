import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { Zap, Gauge, ArrowRight } from 'lucide-react';
import { useInView } from './hooks/useInView';

const vehicles = [
    {
        id: 1,
        name: 'BMW M4 Competition',
        category: 'Performance',
        price: '$74,700',
        image: 'https://images.unsplash.com/photo-1642327996185-812b0dca0e86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBNJTIwcGVyZm9ybWFuY2UlMjBjb3VwZXxlbnwxfHx8fDE3NzA2NTQwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        specs: {
            hp: '503 HP',
            speed: '3.8s 0-60',
            efficiency: '16/23 MPG',
        },
    },
    {
        id: 2,
        name: 'BMW 3 Series',
        category: 'Sedan',
        price: '$43,800',
        image: 'https://images.unsplash.com/photo-1698715316484-9fe6320606d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjAzJTIwc2VyaWVzJTIwc2VkYW58ZW58MXx8fHwxNzcwNjU0MDI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
        specs: {
            hp: '255 HP',
            speed: '5.6s 0-60',
            efficiency: '26/36 MPG',
        },
    },
    {
        id: 3,
        name: 'BMW X5 xDrive',
        category: 'SUV',
        price: '$62,800',
        image: 'https://images.unsplash.com/photo-1615908397724-6dc711db34a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBYNSUyMFNVViUyMGx1eHVyeXxlbnwxfHx8fDE3NzA1NTA4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        specs: {
            hp: '335 HP',
            speed: '5.3s 0-60',
            efficiency: '21/26 MPG',
        },
    },
    {
        id: 4,
        name: 'BMW i4 eDrive40',
        category: 'Electric',
        price: '$56,400',
        image: 'https://images.unsplash.com/photo-1663316265644-d54f76215a09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBlbGVjdHJpYyUyMGk0JTIwdmVoaWNsZXxlbnwxfHx8fDE3NzA2NTQwMjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
        specs: {
            hp: '335 HP',
            speed: '5.5s 0-60',
            efficiency: '301 mi Range',
        },
    },
    {
        id: 5,
        name: 'BMW 5 Series',
        category: 'Sedan',
        price: '$57,200',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBzcG9ydHMlMjBjYXIlMjBkcml2aW5nJTIwcm9hZHxlbnwxfHx8fDE3NzA2NTQwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        specs: {
            hp: '335 HP',
            speed: '5.1s 0-60',
            efficiency: '24/34 MPG',
        },
    },
    {
        id: 6,
        name: 'BMW X7 xDrive40i',
        category: 'SUV',
        price: '$77,850',
        image: 'https://images.unsplash.com/photo-1764458988314-5ce35e94bf63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBzaG93cm9vbSUyMGRpc3BsYXl8ZW58MXx8fHwxNzcwNTQ1MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        specs: {
            hp: '375 HP',
            speed: '5.8s 0-60',
            efficiency: '19/24 MPG',
        },
    },
];

const filters = ['All', 'Sedan', 'SUV', 'Performance', 'Electric'];

export default function VehicleShowcase() {
    const [activeFilter, setActiveFilter] = useState('All');
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef);

    const filteredVehicles =
        activeFilter === 'All'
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
                        EXPLORE OUR LINEUP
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
                        Discover the perfect BMW for your lifestyle. From dynamic sedans to versatile SUVs and electrifying performance.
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
                                    Starting at <span className="text-white">{vehicle.price}</span>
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
                                                POWER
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
                                                0-60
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
                                                {vehicle.category === 'Electric' ? 'RANGE' : 'MPG'}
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
                                        LEARN MORE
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
