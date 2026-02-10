import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const footerSections = [
    {
      title: 'Models',
      links: ['3 Series', '5 Series', '7 Series', 'X3', 'X5', 'X7', 'M Models', 'i Series'],
    },
    {
      title: 'Ownership',
      links: ['Finance Options', 'Service & Parts', 'Warranty', 'BMW Assist', 'Maintenance', 'Insurance'],
    },
    {
      title: 'Company',
      links: ['About BMW', 'Careers', 'News', 'Sustainability', 'Investors', 'Contact Us'],
    },
    {
      title: 'Experience',
      links: ['Test Drive', 'Virtual Showroom', 'Find Dealer', 'Build & Price', 'Compare Models', 'Special Offers'],
    },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
  ];

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-20 py-16 md:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center justify-center w-16 h-16 rounded-full border-2 border-white mb-6">
              <span
                className="text-2xl tracking-tight"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
              >
                BMW
              </span>
            </div>
            <p
              className="text-white/60 mb-6"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '14px',
                lineHeight: 1.6,
              }}
            >
              The Ultimate Driving Machine. Experience the pinnacle of German engineering and luxury.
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
                    className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 hover:bg-[#0066B2] hover:border-[#0066B2] transition-all duration-300 group"
                  >
                    <Icon size={18} className="text-white/70 group-hover:text-white transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3
                className="mb-4"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700,
                  fontSize: '14px',
                  letterSpacing: '0.1em',
                }}
              >
                {section.title.toUpperCase()}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/60 hover:text-[#0066B2] transition-colors duration-300 text-sm"
                      style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="py-12 border-t border-b border-white/10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3
                className="mb-2"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700,
                  fontSize: '24px',
                  letterSpacing: '-0.01em',
                }}
              >
                Stay Connected
              </h3>
              <p
                className="text-white/60"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '14px',
                }}
              >
                Subscribe to receive the latest BMW news, exclusive offers, and updates
              </p>
            </div>
            <form className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#0066B2] transition-colors"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '14px' }}
              />
              <button
                type="submit"
                className="px-8 py-3 bg-[#0066B2] text-white hover:bg-[#0052A3] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,102,178,0.5)]"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700,
                  fontSize: '14px',
                  letterSpacing: '0.1em',
                }}
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[#0066B2]/10 border border-[#0066B2]/30">
              <Phone size={18} className="text-[#0066B2]" />
            </div>
            <div>
              <p
                className="mb-1"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                Call Us
              </p>
              <p
                className="text-white/60"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '14px' }}
              >
                1-800-BMW-DRIVE
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[#0066B2]/10 border border-[#0066B2]/30">
              <Mail size={18} className="text-[#0066B2]" />
            </div>
            <div>
              <p
                className="mb-1"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                Email Us
              </p>
              <p
                className="text-white/60"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '14px' }}
              >
                info@bmwusa.com
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[#0066B2]/10 border border-[#0066B2]/30">
              <MapPin size={18} className="text-[#0066B2]" />
            </div>
            <div>
              <p
                className="mb-1"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                Find Dealer
              </p>
              <p
                className="text-white/60"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '14px' }}
              >
                Locate nearest showroom
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p
              className="text-white/40 text-center md:text-left"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '12px' }}
            >
              © 2026 BMW of North America, LLC. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {['Privacy Policy', 'Terms of Use', 'Cookie Settings', 'Accessibility'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white/40 hover:text-[#0066B2] transition-colors duration-300"
                  style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '12px' }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
