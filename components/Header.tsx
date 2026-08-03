
import React, { useState, useEffect, useContext, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import type { Page } from '../types';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import LanguageSwitcher from './LanguageSwitcher';
import NavDropdown from './NavDropdown';

const Logo = memo(() => {
    const { t } = useContext(LanguageContext);
    return (
        <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-labelledby="logoTitle" className="w-10 h-10 md:w-12 md:h-12 drop-shadow-md">
            <title id="logoTitle">{t.appName} Logo</title>
            <defs>
                {/* 1. Brushed Aluminum Frame Gradient */}
                <linearGradient id="alum-frame-h" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d4d4d8" />
                    <stop offset="20%" stopColor="#f4f4f5" />
                    <stop offset="50%" stopColor="#a1a1aa" />
                    <stop offset="100%" stopColor="#71717a" />
                </linearGradient>

                {/* 2. Professional Squeegee Handle (Metallic Silver) */}
                <linearGradient id="metal-handle-h" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#e4e4e7" />   {/* Light edge */}
                    <stop offset="40%" stopColor="#a1a1aa" />   {/* Darker body */}
                    <stop offset="50%" stopColor="#71717a" />   {/* Shadow groove */}
                    <stop offset="60%" stopColor="#a1a1aa" />   {/* Reflection */}
                    <stop offset="100%" stopColor="#52525b" />  {/* Bottom shadow */}
                </linearGradient>

                {/* 3. Liquid Red Ink (Glossy) */}
                <linearGradient id="wet-ink-h" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#991b1b" />
                </linearGradient>

                {/* 4. Mesh Pattern (The Screen) */}
                <pattern id="pro-mesh-h" x="0" y="0" width="2" height="2" patternUnits="userSpaceOnUse">
                    <rect width="2" height="2" fill="#18181b"/>
                    {/* Subtle thread lines */}
                    <rect x="0" y="0" width="2" height="0.2" fill="#3f3f46" opacity="0.3"/>
                    <rect x="0" y="0" width="0.2" height="2" fill="#3f3f46" opacity="0.3"/>
                </pattern>

                {/* Shadows for depth */}
                <filter id="depth-shadow-h" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="black" floodOpacity="0.4" />
                </filter>
            </defs>
            
            <g filter="url(#depth-shadow-h)">
                {/* Frame Structure */}
                <path d="M8 8 H92 V92 H8 Z M15 15 V85 H85 V15 Z" fill="url(#alum-frame-h)" stroke="#52525b" strokeWidth="0.5"/>
                {/* Frame Screws */}
                <circle cx="11.5" cy="11.5" r="1.5" fill="#71717a" />
                <circle cx="88.5" cy="11.5" r="1.5" fill="#71717a" />
                <circle cx="11.5" cy="88.5" r="1.5" fill="#71717a" />
                <circle cx="88.5" cy="88.5" r="1.5" fill="#71717a" />

                {/* The Silk Mesh */}
                <rect x="15" y="15" width="70" height="70" fill="url(#pro-mesh-h)" />
                
                {/* The Printed Design (Red T-Shirt Shape) */}
                <mask id="design-mask-h">
                    <rect x="15" y="15" width="70" height="40" fill="white" />
                </mask>
                <g mask="url(#design-mask-h)">
                    {/* T-Shirt Icon */}
                    <path d="M30 30 H38 L42 34 L46 30 H70 V80 H30 V30 Z" fill="#ef4444" />
                    {/* Wet Ink Texture on the print */}
                    <path d="M30 30 H70 V50 H30 Z" fill="url(#wet-ink-h)" opacity="0.3" />
                </g>

                {/* --- The Squeegee Assembly (Realistic) --- */}
                <g transform="translate(50, 55) rotate(-8)">
                    
                    {/* 1. The Ink Roll (Liquid accumulation in front) */}
                    <path d="M-32 2 Q0 -10 32 2 V6 H-32 Z" fill="#dc2626" />
                    {/* Ink Specular Highlight (Wet look) */}
                    <path d="M-25 0 Q0 -6 25 0" stroke="white" strokeWidth="1.5" opacity="0.4" fill="none" strokeLinecap="round" />

                    {/* 2. Rubber Blade (The part touching the mesh) */}
                    <rect x="-34" y="0" width="68" height="14" fill="#27272a" rx="1" />
                    
                    {/* 3. Aluminum Handle Body */}
                    <path d="M-36 -18 H36 V2 H-36 Z" fill="url(#metal-handle-h)" stroke="#52525b" strokeWidth="0.5" />
                    
                    {/* 4. Handle Details (Bolts & Groove) */}
                    <line x1="-36" y1="-8" x2="36" y2="-8" stroke="#52525b" strokeWidth="0.5" opacity="0.5" />
                    
                    {/* Realistic Bolts with gradients */}
                    <g>
                        <circle cx="-28" cy="-8" r="2" fill="#d4d4d8" stroke="#52525b" strokeWidth="0.5"/>
                        <circle cx="0" cy="-8" r="2" fill="#d4d4d8" stroke="#52525b" strokeWidth="0.5"/>
                        <circle cx="28" cy="-8" r="2" fill="#d4d4d8" stroke="#52525b" strokeWidth="0.5"/>
                    </g>
                </g>
            </g>
        </svg>
    )
});

interface HeaderProps {
    onNavigate: (page: Page) => void;
    currentPage: Page;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
    const { t, dir } = useContext(LanguageContext);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });

        // Optimized Intersection Observer for Active Section
        if (currentPage === 'home') {
            const sections = document.querySelectorAll('section[id]');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            }, { 
                rootMargin: '-50% 0px -50% 0px', // Precise middle screen trigger
                threshold: 0 
            });
            
            sections.forEach(section => observer.observe(section));
            return () => {
                window.removeEventListener('scroll', handleScroll);
                sections.forEach(section => observer.unobserve(section));
            }
        }
    }, [currentPage]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            // Restore default behavior (which picks up CSS rules)
            document.body.style.overflow = '';
        }
    }, [isMenuOpen]);

    const handleNavClick = (page: Page, anchor?: string) => {
        setIsMenuOpen(false);
        
        if (page !== currentPage) {
            onNavigate(page);
            if (anchor) {
                setTimeout(() => {
                    const element = document.querySelector(anchor);
                    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
            }
        } else {
            if (anchor) {
                const element = document.querySelector(anchor);
                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    };
    
    const mainNavLinks = [
        { href: '#home', label: t.navHome, id: 'home', page: 'home' },
        { href: '#services', label: t.navServices, id: 'services', page: 'home' },
        { href: '#pricing', label: t.navPricing, id: 'pricing', page: 'home' },
        { href: '#gallery', label: t.navGallery, id: 'gallery', page: 'home' },
        { label: t.navBlog, id: 'blog', page: 'blog' },
    ];
    
    const dropdownNavLinks = [
        { href: '#visualizer', label: t.navVisualizer, id: 'visualizer', page: 'home' },
        { href: '#zakat', label: t.zakatNav, id: 'zakat', page: 'home' },
        { href: '#salary-calculator', label: t.salaryNav, id: 'salary-calculator', page: 'home' },
        { label: t.navFutureServices, id: 'future-services', page: 'future-services' },
        { href: '#about', label: t.navAbout, id: 'about', page: 'home' },
        { href: '#contact', label: t.navContact, id: 'contact', page: 'home' },
    ];

    const mobileNavLinks = [...mainNavLinks, ...dropdownNavLinks];

    return (
        <>
            <motion.header
                className="fixed top-4 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8 pointer-events-none"
            >
                <div className={`mx-auto max-w-7xl rounded-full border transition-all duration-300 pointer-events-auto flex items-center justify-between ${
                    isScrolled 
                        ? 'bg-zinc-950/75 backdrop-blur-xl border-zinc-800/80 shadow-2xl shadow-black/60 py-2.5 px-6' 
                        : 'bg-zinc-950/25 backdrop-blur-md border-white/5 py-3.5 px-6'
                }`}>
                    {/* Logo & Live Status */}
                    <div className="flex items-center space-x-3 rtl:space-x-reverse z-50 relative">
                        <button onClick={() => handleNavClick('home', '#home')} className="flex items-center space-x-3 rtl:space-x-reverse text-white group outline-none">
                            <div className="transform group-hover:scale-105 transition-transform duration-300">
                                <Logo />
                            </div>
                            <div className="flex flex-col text-right rtl:text-right">
                                <span className="text-lg md:text-xl font-bold tracking-tight text-white group-hover:text-sky-400 transition-colors">
                                   {t.appName}
                                </span>
                                <span className="hidden md:flex items-center gap-1.5 text-[10px] text-emerald-400 font-medium">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                                    <span>متاح 24/7</span>
                                </span>
                            </div>
                        </button>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center space-x-1 rtl:space-x-reverse bg-zinc-900/40 backdrop-blur-md rounded-full px-2 py-1.5 border border-zinc-800/50">
                        {mainNavLinks.map(link => {
                            const isActive = (currentPage === 'home' && activeSection === link.id) || (currentPage === link.page && link.id !== 'home' && activeSection === '');
                            return (
                                <button 
                                    key={link.id} 
                                    onClick={() => handleNavClick(link.page as Page, link.href)} 
                                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 z-10 ${ isActive ? 'text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/20'}`}
                                >
                                    {isActive && (
                                        <motion.div 
                                            layoutId="activeNavTab"
                                            className="absolute inset-0 bg-sky-500/10 border border-sky-500/30 rounded-full shadow-[0_0_15px_rgba(14,165,233,0.15)] -z-10"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                    {link.label}
                                </button>
                            );
                        })}
                        <NavDropdown 
                            links={dropdownNavLinks} 
                            onNavigate={handleNavClick}
                            activeSection={activeSection}
                            currentPage={currentPage}
                        />
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center space-x-3 rtl:space-x-reverse z-50 relative">
                        <div className="hidden sm:block">
                            <LanguageSwitcher />
                        </div>
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)} 
                            className="lg:hidden p-2.5 text-zinc-200 bg-zinc-900/80 backdrop-blur-md rounded-xl border border-zinc-800 focus:outline-none active:scale-95 transition-transform" 
                            aria-label="Menu"
                        >
                           {isMenuOpen ? <FiX size={22}/> : <FiMenu size={22}/>}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
                        exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-2xl lg:hidden flex flex-col pt-24 pb-8 overflow-y-auto"
                        style={{ height: '100dvh' }} 
                    >
                        <div className="container mx-auto px-6 flex flex-col space-y-2 pb-10">
                            <div className="flex justify-end mb-6 sm:hidden">
                                <LanguageSwitcher />
                            </div>
                            {mobileNavLinks.map((link, i) => (
                                <motion.button
                                    key={link.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => handleNavClick(link.page as Page, link.href)}
                                    className={`group flex items-center justify-between w-full p-4 rounded-2xl text-lg font-bold transition-all ${
                                        (currentPage === 'home' && activeSection === link.id) ? 
                                        'bg-zinc-900 text-white border border-zinc-800' : 
                                        'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                                    }`}
                                >
                                    <span>{link.label}</span>
                                    {(currentPage === 'home' && activeSection === link.id) && (
                                        <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_10px_#0ea5e9]"></div>
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default memo(Header);
