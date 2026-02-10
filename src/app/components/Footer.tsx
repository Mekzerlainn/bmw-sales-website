import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { useRef } from 'react';
import { useInView } from './hooks/useInView';

const footerLinks = {
    models: [
        { label: '3 Serisi', href: '#' },
        { label: '5 Serisi', href: '#' },
        { label: 'X5', href: '#' },
        { label: 'X7', href: '#' },
        { label: 'M Serisi', href: '#' },
        { label: 'i4 Elektrikli', href: '#' },
    ],
    ownership: [
        { label: 'Finansman Seçenekleri', href: '#' },
        { label: 'Bakım', href: '#' },
        { label: 'Garanti', href: '#' },
        { label: 'Sigorta', href: '#' },
        { label: 'Yol Yardımı', href: '#' },
        { label: 'Sürücü Portalı', href: '#' },
    ],
    company: [
        { label: 'BMW Hakkında', href: '#' },
        { label: 'Kariyer', href: '#' },
        { label: 'Sürdürülebilirlik', href: '#' },
        { label: 'Basın', href: '#' },
        { label: 'Yatırımcı İlişkileri', href: '#' },
        { label: 'İletişim', href: '#' },
    ],
    experience: [
        { label: 'Test Sürüşü', href: '#' },
        { label: 'Yetkili Satıcı Bul', href: '#' },
        { label: 'BMW Etkinlikleri', href: '#' },
        { label: 'Sürüş Deneyimi', href: '#' },
        { label: 'Müze', href: '#' },
        { label: 'Ürünler', href: '#' },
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
                        <div className="flex items-center justify-center w-16 h-16 rounded-full border-2 border-transparent bg-white overflow-hidden mb-6">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg"
                                alt="BMW Logo"
                                className="w-full h-full object-cover"
                            />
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
                            Gerçek Sürüş Keyfi. Her yolculukta lüks, performans ve inovasyonu deneyimleyin.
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
                                {category === 'models' ? 'MODELLER' :
                                    category === 'ownership' ? 'SAHİPLİK' :
                                        category === 'company' ? 'ŞİRKET' :
                                            'DENEYİM'}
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
                                Bağlantıda Kalın
                            </h3>
                            <p
                                className="text-white/60"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '14px' }}
                            >
                                En son BMW haberlerini, tekliflerini ve güncellemelerini almak için abone olun
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <input
                                type="email"
                                placeholder="E-posta adresiniz"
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
                                    ABONE OL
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
                                BİZİ ARAYIN
                            </p>
                            <p
                                className="text-white"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px' }}
                            >
                                444 22 69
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
                                BİZE YAZIN
                            </p>
                            <p
                                className="text-white"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px' }}
                            >
                                iletisim@bmw.com.tr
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
                                YETKİLİ SATICI BUL
                            </p>
                            <a
                                href="#"
                                className="text-[#0066B2] hover:text-[#00D4FF] transition-colors"
                                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px' }}
                            >
                                En Yakınını Bul →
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
                        © 2026 BMW Türkiye. Tüm hakları saklıdır.
                    </p>

                    <div className="flex flex-wrap gap-6">
                        {['Gizlilik Politikası', 'Kullanım Şartları', 'Çerez Ayarları', 'Erişilebilirlik'].map((link) => (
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
