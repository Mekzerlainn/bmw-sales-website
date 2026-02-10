import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
    isScrolled: boolean;
}

export default function Navigation({ isScrolled }: NavigationProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { label: 'MODELLER', href: '#models' },
        { label: 'ELEKTRİKLİ', href: '#electric' },
        { label: 'PERFORMANS', href: '#performance' },
        { label: 'İNOVASYON', href: '#innovation' },
        { label: 'HİZMETLER', href: '#ownership' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
                }`}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-20 py-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex items-center"
                    >
                        <div className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-transparent bg-white overflow-hidden">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg"
                                alt="BMW Logo"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="hidden md:flex items-center gap-8"
                    >
                        {navLinks.map((link, index) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm tracking-wider hover:text-[#0066B2] transition-colors duration-300 relative group"
                                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0066B2] group-hover:w-full transition-all duration-300" />
                            </a>
                        ))}
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="hidden md:flex items-center gap-4"
                    >
                        <button className="px-6 py-2.5 text-sm tracking-wider hover:text-[#0066B2] transition-colors duration-300"
                            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}>
                            YETKİLİ SATICI BUL
                        </button>
                        <button className="px-6 py-2.5 bg-[#0066B2] text-white text-sm tracking-wider hover:bg-[#0052A3] hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(0,102,178,0.5)]"
                            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}>
                            TEST SÜRÜŞÜ
                        </button>
                    </motion.div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 hover:text-[#0066B2] transition-colors"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden mt-6 pb-6 border-t border-white/10"
                    >
                        <div className="flex flex-col gap-4 mt-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-sm tracking-wider hover:text-[#0066B2] transition-colors py-2"
                                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <div className="flex flex-col gap-3 mt-4">
                                <button className="w-full px-6 py-3 text-sm tracking-wider border border-white hover:bg-white hover:text-black transition-all"
                                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}>
                                    YETKİLİ SATICI BUL
                                </button>
                                <button className="w-full px-6 py-3 bg-[#0066B2] text-white text-sm tracking-wider hover:bg-[#0052A3] transition-all"
                                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}>
                                    TEST SÜRÜŞÜ
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.nav>
    );
}
