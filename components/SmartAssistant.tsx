
import React, { useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { FaRobot, FaWhatsapp, FaMapMarkerAlt, FaFileInvoiceDollar, FaTruck, FaTimes, FaArrowLeft, FaHeadset } from 'react-icons/fa';

const SmartAssistant: React.FC = () => {
    const { t, dir } = useContext(LanguageContext);
    const [isOpen, setIsOpen] = useState(false);
    const [view, setView] = useState<'menu' | 'contact-options'>('menu');
    const [pendingMessage, setPendingMessage] = useState('');

    // Both numbers are Customer Service now
    const departments = [
        { 
            id: 'support1',
            label: t.smartAssistDeptSupport, // Customer Service (Main)
            number: '201012379950',
            icon: <FaHeadset size={20} />,
            color: 'bg-emerald-600'
        },
        { 
            id: 'support2',
            label: t.smartAssistDeptSales, // Customer Service (Secondary)
            number: '201551659399',
            icon: <FaHeadset size={20} />,
            color: 'bg-sky-600'
        }
    ];

    // Reset view when closing
    useEffect(() => {
        if (!isOpen) {
            setTimeout(() => {
                setView('menu');
                setPendingMessage('');
            }, 300);
        }
    }, [isOpen]);

    const handleWhatsAppRedirect = (number: string) => {
        const url = `https://wa.me/${number}?text=${encodeURIComponent(pendingMessage)}`;
        window.open(url, '_blank');
        setIsOpen(false);
    };

    const handleScrollToQuote = () => {
        const quoteSection = document.getElementById('quote');
        if (quoteSection) {
            quoteSection.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
        }
    };

    const menuItems = [
        { 
            id: 'quote', 
            label: t.smartAssistQuote, 
            icon: <FaFileInvoiceDollar />, 
            action: handleScrollToQuote, // Scroll to main form
            color: 'bg-emerald-500'
        },
        { 
            id: 'location', 
            label: t.smartAssistLocation, 
            icon: <FaMapMarkerAlt />, 
            action: () => {
                setPendingMessage(t.smartAssistMsgLocation);
                setView('contact-options');
            },
            color: 'bg-blue-500'
        },
        { 
            id: 'track', 
            label: t.smartAssistTrack, 
            icon: <FaTruck />, 
            action: () => {
                setPendingMessage(t.smartAssistMsgTrack);
                setView('contact-options');
            },
            color: 'bg-amber-500'
        },
        { 
            id: 'chat', 
            label: t.smartAssistChat, 
            icon: <FaWhatsapp />, 
            action: () => {
                setPendingMessage(t.smartAssistMsgChat);
                setView('contact-options');
            },
            color: 'bg-green-600'
        },
    ];

    const variants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: 20 }
    };

    return (
        <div className="fixed bottom-6 left-6 z-[60] flex flex-col items-start pointer-events-none font-sans">
            
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
                        className="mb-4 ml-2 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden w-80 pointer-events-auto ring-1 ring-black/5"
                    >
                        {/* Header Gradient Line */}
                        <div className="h-1 w-full bg-gradient-to-r from-sky-500 via-purple-500 to-emerald-500"></div>

                        <div className="p-5">
                            {/* Dynamic Header */}
                            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                                <div className="flex items-center gap-2">
                                    {view === 'menu' ? (
                                        <>
                                            <div className="w-8 h-8 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-400">
                                                <FaRobot />
                                            </div>
                                            <span className="font-bold text-white text-lg">{t.smartAssistTitle}</span>
                                        </>
                                    ) : (
                                        <button 
                                            onClick={() => {
                                                setView('menu');
                                                setPendingMessage('');
                                            }} 
                                            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
                                        >
                                            <div className="p-1 rounded-full group-hover:bg-white/10">
                                                <FaArrowLeft className={dir === 'rtl' ? 'rotate-180' : ''} />
                                            </div>
                                            <span className="text-sm font-bold">
                                                {t.smartAssistSelectNumber}
                                            </span>
                                        </button>
                                    )}
                                </div>
                                <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                                    <FaTimes />
                                </button>
                            </div>

                            {/* Content Area */}
                            <div className="relative min-h-[200px]">
                                <AnimatePresence mode="wait">
                                    {view === 'menu' ? (
                                        <motion.div 
                                            key="menu"
                                            variants={variants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            className="grid grid-cols-2 gap-3"
                                        >
                                            {menuItems.map((item, index) => (
                                                <motion.button
                                                    key={item.id}
                                                    whileHover={{ scale: 1.02, y: -2 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    onClick={item.action}
                                                    className="flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 hover:border-white/10 transition-all group"
                                                >
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white mb-3 shadow-lg ${item.color}`}>
                                                        {item.icon}
                                                    </div>
                                                    <span className="text-xs font-bold text-zinc-300 group-hover:text-white">{item.label}</span>
                                                </motion.button>
                                            ))}
                                        </motion.div>
                                    ) : (
                                        <motion.div 
                                            key="contact-options"
                                            variants={variants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            className="space-y-3"
                                        >
                                            <p className="text-xs text-zinc-400 mb-2 text-center">اختر الرقم للتواصل:</p>
                                            {departments.map((dept) => (
                                                <button
                                                    key={dept.id}
                                                    onClick={() => handleWhatsAppRedirect(dept.number)}
                                                    className="w-full flex items-center p-3 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500 transition-all group relative overflow-hidden"
                                                >
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md mr-3 rtl:mr-0 rtl:ml-3 ${dept.color}`}>
                                                        {dept.icon}
                                                    </div>
                                                    <div className="flex flex-col items-start">
                                                        <span className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">{dept.label}</span>
                                                        <span className="text-xs text-zinc-500 font-mono" dir="ltr">+{dept.number}</span>
                                                    </div>
                                                    <div className="absolute right-4 rtl:right-auto rtl:left-4 opacity-0 group-hover:opacity-100 transition-opacity text-zinc-400">
                                                        <FaWhatsapp />
                                                    </div>
                                                </button>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className={`pointer-events-auto w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(14,165,233,0.4)] text-white transition-colors relative z-50 ${isOpen ? 'bg-zinc-800 hover:bg-zinc-700 ring-2 ring-white/10' : 'bg-gradient-to-tr from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500'}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                            <FaTimes size={20} />
                        </motion.div>
                    ) : (
                        <motion.div key="robot" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="relative flex items-center justify-center">
                            <FaRobot size={24} />
                            <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-zinc-900"></span>
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
};

export default SmartAssistant;
