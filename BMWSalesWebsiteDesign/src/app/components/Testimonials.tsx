import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useInView } from './hooks/useInView';

const testimonials = [
  {
    id: 1,
    name: 'Michael Chen',
    location: 'San Francisco, CA',
    model: 'BMW M4 Competition',
    rating: 5,
    text: 'The M4 Competition is an absolute masterpiece. The combination of raw power, precise handling, and luxurious comfort is unmatched. Every drive feels special.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'Sarah Martinez',
    location: 'Austin, TX',
    model: 'BMW X5 xDrive',
    rating: 5,
    text: 'As a family vehicle, the X5 exceeds all expectations. Spacious, safe, and incredibly refined. The technology features make every journey effortless and enjoyable.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'David Thompson',
    location: 'Miami, FL',
    model: 'BMW i4 eDrive40',
    rating: 5,
    text: 'Going electric with BMW was the best decision. The i4 delivers thrilling performance while being environmentally conscious. The range anxiety is non-existent.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'Emily Johnson',
    location: 'Seattle, WA',
    model: 'BMW 3 Series',
    rating: 5,
    text: 'The 3 Series perfectly balances sportiness and elegance. It\'s my daily driver and I look forward to every commute. The build quality is exceptional.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef);

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 md:px-20 bg-[#1C1C1C] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at center, rgba(0,102,178,0.2) 0%, transparent 70%)',
            backgroundSize: '100px 100px',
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
            Hear from BMW owners who experience the ultimate driving machine every day
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Main Testimonial */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-[#0A0A0A] border border-white/10 p-8 md:p-12 relative"
          >
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote size={80} className="text-[#0066B2]" />
            </div>

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p
                className="mb-8 text-white/90"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 300,
                  fontSize: 'clamp(18px, 2vw, 24px)',
                  lineHeight: 1.7,
                }}
              >
                "{testimonials[activeIndex].text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#0066B2]">
                  <img
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontWeight: 600,
                      fontSize: '18px',
                    }}
                  >
                    {testimonials[activeIndex].name}
                  </p>
                  <p
                    className="text-white/60"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '14px',
                    }}
                  >
                    {testimonials[activeIndex].location}
                  </p>
                  <p
                    className="text-[#0066B2]"
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontWeight: 600,
                      fontSize: '14px',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {testimonials[activeIndex].model}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={handlePrevious}
              className="w-12 h-12 flex items-center justify-center bg-[#0A0A0A] border border-white/20 hover:border-[#0066B2] hover:bg-[#0066B2] transition-all duration-300 group"
            >
              <ChevronLeft size={24} className="text-white/70 group-hover:text-white transition-colors" />
            </button>

            {/* Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-12 h-1.5 bg-[#0066B2]'
                      : 'w-8 h-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-12 h-12 flex items-center justify-center bg-[#0A0A0A] border border-white/20 hover:border-[#0066B2] hover:bg-[#0066B2] transition-all duration-300 group"
            >
              <ChevronRight size={24} className="text-white/70 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        {/* Social Proof Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10"
        >
          <div className="text-center">
            <p
              className="mb-2 text-[#0066B2]"
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                fontSize: '40px',
              }}
            >
              4.9/5
            </p>
            <p
              className="text-white/60"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '14px',
              }}
            >
              Average Customer Rating
            </p>
          </div>
          <div className="text-center">
            <p
              className="mb-2 text-[#0066B2]"
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                fontSize: '40px',
              }}
            >
              15,000+
            </p>
            <p
              className="text-white/60"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '14px',
              }}
            >
              Five-Star Reviews
            </p>
          </div>
          <div className="text-center">
            <p
              className="mb-2 text-[#0066B2]"
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                fontSize: '40px',
              }}
            >
              92%
            </p>
            <p
              className="text-white/60"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '14px',
              }}
            >
              Would Recommend
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
