import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useInView } from './hooks/useInView';

const testimonials = [
    {
        id: 1,
        name: 'Michael Anderson',
        location: 'Los Angeles, CA',
        model: 'BMW M4 Competition',
        rating: 5,
        quote: 'The M4 Competition is an absolute masterpiece. The power delivery is intoxicating, and the handling is razor-sharp. BMW has truly created the ultimate driving machine.',
        avatar: 'https://i.pravatar.cc/150?img=12',
    },
    {
        id: 2,
        name: 'Sarah Chen',
        location: 'San Francisco, CA',
        model: 'BMW i4 eDrive40',
        rating: 5,
        quote: 'Transitioning to electric has never been easier. The i4 combines BMW\'s legendary driving dynamics with zero emissions. It\'s the perfect blend of performance and sustainability.',
        avatar: 'https://i.pravatar.cc/150?img=45',
    },
    {
        id: 3,
        name: 'David Martinez',
        location: 'Miami, FL',
        model: 'BMW X5 xDrive',
        rating: 5,
        quote: 'The X5 is the perfect family SUV. Luxurious, spacious, and incredibly capable. Whether it\'s a road trip or daily commute, this vehicle exceeds expectations every time.',
        avatar: 'https://i.pravatar.cc/150?img=33',
    },
    {
        id: 4,
        name: 'Emily Thompson',
        location: 'New York, NY',
        model: 'BMW 5 Series',
        rating: 5,
        quote: 'Elegance meets performance in the 5 Series. The interior is a sanctuary of luxury, and the technology is incredibly intuitive. This is what a premium sedan should be.',
        avatar: 'https://i.pravatar.cc/150?img=47',
    },
];

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef);

    const nextTestimonial = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const activeTestimonial = testimonials[activeIndex];

    return (
        <section ref={sectionRef} className="py-24 md:py-32 px-6 md:px-20 bg-[#1C1C1C] relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0"
                    style={{
                        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '50px 50px',
                    }}
                />
            </div>

            <div className="max-w-[1200px] mx-auto relative z-10">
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
                        OWNER EXPERIENCES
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
                        Hear from our passionate BMW owners about their driving experiences
                    </p>
                </motion.div>

                {/* Testimonial Card */}
                <motion.div
                    key={activeTestimonial.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative bg-[#0A0A0A] border border-white/10 p-8 md:p-12"
                >
                    {/* Quote Icon */}
                    <div className="absolute top-8 right-8 opacity-10">
                        <Quote size={80} className="text-[#0066B2]" />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                        {[...Array(activeTestimonial.rating)].map((_, i) => (
                            <Star key={i} size={20} className="fill-[#D4AF37] text-[#D4AF37]" />
                        ))}
                    </div>

                    {/* Quote */}
                    <p
                        className="mb-8 text-white/90 relative z-10"
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: 'clamp(18px, 2.5vw, 24px)',
                            lineHeight: 1.7,
                            fontStyle: 'italic',
                        }}
                    >
                        "{activeTestimonial.quote}"
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#0066B2]">
                            <img
                                src={activeTestimonial.avatar}
                                alt={activeTestimonial.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <p
                                className="mb-1"
                                style={{
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 600,
                                    fontSize: '18px',
                                }}
                            >
                                {activeTestimonial.name}
                            </p>
                            <p
                                className="text-white/60 text-sm"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
                            >
                                {activeTestimonial.location}
                            </p>
                            <p
                                className="text-[#0066B2] text-sm mt-1"
                                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                            >
                                {activeTestimonial.model}
                            </p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-10 pt-8 border-t border-white/10">
                        <button
                            onClick={prevTestimonial}
                            className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-[#0066B2] hover:bg-[#0066B2] transition-all duration-300 group"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft size={20} className="group-hover:scale-110 transition-transform" />
                        </button>

                        {/* Indicators */}
                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`transition-all duration-300 ${index === activeIndex
                                            ? 'w-12 h-1.5 bg-[#0066B2]'
                                            : 'w-8 h-1.5 bg-white/20 hover:bg-white/40'
                                        }`}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextTestimonial}
                            className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-[#0066B2] hover:bg-[#0066B2] transition-all duration-300 group"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight size={20} className="group-hover:scale-110 transition-transform" />
                        </button>
                    </div>
                </motion.div>

                {/* Social Proof Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="grid grid-cols-3 gap-6 mt-12"
                >
                    {[
                        { value: '98%', label: 'Customer Satisfaction' },
                        { value: '2,500+', label: 'Five-Star Reviews' },
                        { value: '95%', label: 'Would Recommend' },
                    ].map((stat, index) => (
                        <div key={index} className="text-center p-6 bg-[#0A0A0A]/50 border border-white/5">
                            <p
                                className="mb-2 text-[#0066B2]"
                                style={{
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 700,
                                    fontSize: 'clamp(24px, 3vw, 36px)',
                                }}
                            >
                                {stat.value}
                            </p>
                            <p
                                className="text-white/60 text-sm"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
                            >
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
