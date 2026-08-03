
import React, { useContext, memo } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import { FaFacebook, FaInstagram, FaWhatsapp, FaTwitter, FaYoutube, FaTiktok } from 'react-icons/fa';
import type { Page } from '../types';

const socialLinks = {
    whatsapp: 'https://wa.me/201012379950',
    facebookPage: 'https://www.facebook.com/profile.php?id=61592110839693',
    facebookProfile: 'https://www.facebook.com/profile.php?id=61590407287677',
    instagram: 'https://www.instagram.com/mohamed.alam8945/',
    twitter: 'https://x.com/alsayid_eid',
    youtube: 'https://www.youtube.com/@BeyondLimits-l2w',
    tiktok: 'https://www.tiktok.com/@muhammadeidalsayi',
};

const Logo = memo(() => {
    const { t } = useContext(LanguageContext);
    return (
        <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-labelledby="footerLogoTitle">
            <title id="footerLogoTitle">{t.appName} Logo</title>
            <defs>
                <linearGradient id="alum-frame-f" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d4d4d8" />
                    <stop offset="50%" stopColor="#a1a1aa" />
                    <stop offset="100%" stopColor="#71717a" />
                </linearGradient>
                <linearGradient id="metal-handle-f" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#e4e4e7" />
                    <stop offset="40%" stopColor="#a1a1aa" />
                    <stop offset="60%" stopColor="#a1a1aa" />
                    <stop offset="100%" stopColor="#52525b" />
                </linearGradient>
                <linearGradient id="wet-ink-f" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#991b1b" />
                </linearGradient>
                
                {/* Mesh Pattern */}
                <pattern id="pro-mesh-f" x="0" y="0" width="2" height="2" patternUnits="userSpaceOnUse">
                    <rect width="2" height="2" fill="#18181b"/>
                    <rect x="0" y="0" width="2" height="0.2" fill="#3f3f46" opacity="0.4"/>
                    <rect x="0" y="0" width="0.2" height="2" fill="#3f3f46" opacity="0.4"/>
                </pattern>
            </defs>
            <g>
                <path d="M8 8 H92 V92 H8 Z M15 15 V85 H85 V15 Z" fill="url(#alum-frame-f)" stroke="#52525b" strokeWidth="0.5"/>
                <rect x="15" y="15" width="70" height="70" fill="url(#pro-mesh-f)" />
                
                <mask id="design-mask-f">
                    <rect x="15" y="55" width="70" height="30" fill="white" />
                </mask>
                <g mask="url(#design-mask-f)">
                    <path d="M30 30 H38 L42 34 L46 30 H70 V80 H30 V30 Z" fill="#ef4444" />
                </g>

                <g transform="translate(50, 55) rotate(-8)">
                    <path d="M-32 2 Q0 -10 32 2 V6 H-32 Z" fill="#dc2626" />
                    <path d="M-25 0 Q0 -6 25 0" stroke="white" strokeWidth="1.5" opacity="0.4" fill="none" strokeLinecap="round" />
                    <rect x="-34" y="0" width="68" height="14" fill="#27272a" rx="1" />
                    <path d="M-36 -18 H36 V2 H-36 Z" fill="url(#metal-handle-f)" stroke="#52525b" strokeWidth="0.5" />
                    <g>
                        <circle cx="-28" cy="-8" r="2" fill="#d4d4d8" />
                        <circle cx="0" cy="-8" r="2" fill="#d4d4d8" />
                        <circle cx="28" cy="-8" r="2" fill="#d4d4d8" />
                    </g>
                </g>
            </g>
        </svg>
    )
});

interface FooterProps {
    onNavigate: (page: Page) => void;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};


const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    const { t } = useContext(LanguageContext);

    const handleNavClick = (anchor: string) => {
        onNavigate('home');
        setTimeout(() => {
            const el = document.querySelector(anchor);
            if(el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    const mainNavLinks = [
        { href: '#home', label: t.navHome },
        { href: '#services', label: t.navServices },
        { href: '#pricing', label: t.navPricing },
        { href: '#gallery', label: t.navGallery },
    ];
    
    const secondaryNavLinks = [
        { href: '#about', label: t.navAbout },
        { href: '#contact', label: t.navContact },
        { href: '#zakat', label: t.zakatNav },
        { href: '#salary-calculator', label: t.salaryNav },
        { label: t.navBlog, page: 'blog' },
    ];

    return (
        <footer className="bg-[#09090b] border-t border-zinc-900 pt-16 pb-8">
            <motion.div 
                className="container mx-auto px-4 sm:px-6 lg:px-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
                    {/* Brand Column */}
                    <motion.div variants={itemVariants} className="lg:col-span-4">
                        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
                            <Logo />
                            <span className="text-2xl font-bold text-white tracking-tight">{t.appName}</span>
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mb-6">{t.heroSubtitle}</p>
                        <div className="flex gap-4 text-zinc-400">
                            <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-colors bg-zinc-900 p-2 rounded-lg border border-zinc-800"><FaWhatsapp size={20} /></a>
                            <a href={socialLinks.facebookPage} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors bg-zinc-900 p-2 rounded-lg border border-zinc-800"><FaFacebook size={20} /></a>
                            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors bg-zinc-900 p-2 rounded-lg border border-zinc-800"><FaInstagram size={20} /></a>
                            <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors bg-zinc-900 p-2 rounded-lg border border-zinc-800"><FaYoutube size={20} /></a>
                            <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200 transition-colors bg-zinc-900 p-2 rounded-lg border border-zinc-800"><FaTiktok size={20} /></a>
                            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors bg-zinc-900 p-2 rounded-lg border border-zinc-800"><FaTwitter size={20} /></a>
                        </div>
                    </motion.div>

                    {/* Links Grid */}
                    <motion.div variants={itemVariants} className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">{t.navHome}</h3>
                            <ul className="space-y-3">
                                {mainNavLinks.map(link => (
                                    <li key={link.href}>
                                        <button onClick={() => handleNavClick(link.href)} className="text-sm text-zinc-400 hover:text-white hover:translate-x-1 rtl:hover:-translate-x-1 transition-all duration-200">{link.label}</button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">{t.navAbout}</h3>
                            <ul className="space-y-3">
                                {secondaryNavLinks.map(link => (
                                    <li key={link.label}>
                                        <button onClick={() => link.page ? onNavigate(link.page as Page) : handleNavClick(link.href!)} className="text-sm text-zinc-400 hover:text-white hover:translate-x-1 rtl:hover:-translate-x-1 transition-all duration-200">{link.label}</button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">{t.navContact}</h3>
                            <ul className="space-y-4 text-sm text-zinc-400">
                                <li className="flex items-start gap-3">
                                    <span className="mt-1 block w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
                                    <span dir="ltr">+20 101 237 9950</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-1 block w-2 h-2 rounded-full bg-zinc-600 shrink-0"></span>
                                    <span>Gheitah, Belbeis, Sharqia</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div variants={itemVariants} className="mt-16 pt-8 border-t border-zinc-900 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
                    <p>&copy; {new Date().getFullYear()} {t.footerCopyright}</p>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                            <span>{t.footerDevelopedBy}</span>
                            <span className="text-red-500">❤</span>
                        </div>
                        <span className="text-zinc-700">|</span>
                        <span>{t.footerMadeWithPassion}</span>
                    </div>
                </motion.div>
            </motion.div>
        </footer>
    );
};

export default memo(Footer);
