import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { useRef } from 'react';
import { useInView } from './hooks/useInView';

const footerLinks = {
    models: [
        { label: '3 Series', href: '#' },
        { label: '5 Series', href: '#' },
        { label: 'X5', href: '#' },
        { label: 'X7', href: '#' },
        { label: 'M Series', href: '#' },
        { label: 'i4 Electric', href: '#' },
    ],
    ownership: [
        { label: 'Finance Options', href: '#' },
        { label: 'Maintenance', href: '#' },
        { label: 'Warranty', href: '#' },
        { label: 'Insurance', href: '#' },
        { label: 'Roadside Assistance', href: '#' },
        { label: 'Owner Portal', href: '#' },
    ],
    company: [
        { label: 'About BMW', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Sustainability', href: '#' },
        { label: 'Press', href: '#' },
        { label: 'Investor Relations', href: '#' },
        { label: 'Contact Us', href: '#' },
    ],
    experience: [
        { label: 'Test Drive', href: '#' },
        { label: 'Find a Dealer', href: '#' },
        { label: 'BMW Events', href: '#' },
        { label: 'Driving Experience', href: '#' },
        { label: 'Museum', href: '#' },
        { label: 'Merchandise', href: '#' },
    ],
};

const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef);

    return (
        <footer ref={sectionRef} className="bg-[#0A0A0A] border-t border-white/10">
            <div className="max-w-[1440px] mx-auto px-6 md:px-20 py-16 md:py-20">
                {/* Top Section */}
                <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 mb-16">
                    {/* Brand Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2"
                    >
                        {/* Logo */}
                        <div className="flex items-center justify-center w-16 h-16 rounded-full border-2 border-white mb-6">
                            <span
                                className="text-2xl tracking-tight"
                                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
                            >
                                BMW
                            </span>
                        </div>

                        <p
                            className="mb-6 text-white/60 max-w-[300px]"
                            style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 300,
                                fontSize: '14px',
                                lineHeight: 1.7,
                            }}
                        >
                            The Ultimate Driving Machine. Experience luxury, performance, and innovation in every journey.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        className="w-10 h-10 flex items-center justify-center border border-white/20 hover:border-[#0066B2] hover:bg-[#0066B2] transition-all duration-300 group"
                                    >
                                        <Icon size={18} className="group-hover:scale-110 transition-transform" />
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Links Columns */}
                    {Object.entries(footerLinks).map(([category, links], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
                        >
                            <h3
                                className="mb-6"
                                style={{
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 700,
                                    fontSize: '14px',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                {category.toUpperCase()}
                            </h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-white/60 hover:text-[#0066B2] transition-colors duration-300 text-sm"
                                            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Newsletter Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="py-12 border-t border-b border-white/10 mb-12"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3
                                className="mb-2"
                                style={{
                                    fontFamily: 'Montserrat, sans-serif',
                                    fontWeight: 700,
                                    fontSize: '24px',
                                }}
                            >
                                Stay Connected
                            </h3>
                            <p
                                className="text-white/60"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '14px' }}
                            >
                                Subscribe to receive the latest BMW news, offers, and updates
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-3 bg-[#1C1C1C] border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066B2] transition-colors"
                                style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}
                            />
                            <button className="px-8 py-3 bg-[#0066B2] text-white hover:bg-[#0052A3] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,102,178,0.5)]">
                                <span
                                    style={{
                                        fontFamily: 'Montserrat, sans-serif',
                                        fontWeight: 700,
                                        fontSize: '14px',
                                        letterSpacing: '0.05em',
                                    }}
                                >
                                    SUBSCRIBE
                                </span>
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
                >
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 flex items-center justify-center bg-[#0066B2]/10 border border-[#0066B2]/30">
                            <Phone size={18} className="text-[#0066B2]" />
                        </div>
                        <div>
                            <p
                                className="mb-1 text-sm text-white/50"
                                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                            >
                                CALL US
                            </p>
                            <p
                                className="text-white"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px' }}
                            >
                                1-800-BMW-USA
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 flex items-center justify-center bg-[#0066B2]/10 border border-[#0066B2]/30">
                            <Mail size={18} className="text-[#0066B2]" />
                        </div>
                        <div>
                            <p
                                className="mb-1 text-sm text-white/50"
                                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                            >
                                EMAIL US
                            </p>
                            <p
                                className="text-white"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px' }}
                            >
                                contact@bmw.com
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 flex items-center justify-center bg-[#0066B2]/10 border border-[#0066B2]/30">
                            <MapPin size={18} className="text-[#0066B2]" />
                        </div>
                        <div>
                            <p
                                className="mb-1 text-sm text-white/50"
                                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                            >
                                FIND DEALER
                            </p>
                            <a
                                href="#"
                                className="text-[#0066B2] hover:text-[#00D4FF] transition-colors"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px' }}
                            >
                                Locate Nearest →
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10"
                >
                    <p
                        className="text-white/40 text-sm"
                        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
                    >
                        © 2026 BMW of North America, LLC. All rights reserved.
                    </p>

                    <div className="flex flex-wrap gap-6">
                        {['Privacy Policy', 'Terms of Use', 'Cookie Settings', 'Accessibility'].map((link) => (
                            <a
                                key={link}
                                href="#"
                                className="text-white/40 hover:text-white transition-colors text-sm"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
