
import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiPhone, FiMessageSquare } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { LanguageContext } from '../App';

const ExitIntentPopup: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { t, dir } = useContext(LanguageContext);
    const [clientPhone, setClientPhone] = useState('');
    const [message, setMessage] = useState('');
    const [selectedSupport, setSelectedSupport] = useState('201012379950');

    const supportOptions = [
        { number: '201012379950', label: '010 1237 9950', name: 'خدمة العملاء 1' },
        { number: '201551659399', label: '015 5165 9399', name: 'خدمة العملاء 2' },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Construct message
        const text = `السلام عليكم،\nكنت بتصفح الموقع وعندي استفسار.\n\nرقمي: ${clientPhone}\nرسالتي: ${message}`;
        
        // Redirect to WhatsApp
        const url = `https://wa.me/${selectedSupport}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
        
        onClose();
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="relative bg-zinc-900 border border-zinc-700 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                {/* Header Decoration */}
                <div className="h-2 w-full bg-gradient-to-r from-green-500 via-emerald-500 to-green-600"></div>
                
                <button onClick={onClose} className="absolute top-4 right-4 rtl:right-auto rtl:left-4 text-zinc-400 hover:text-zinc-200 transition-colors z-10">
                    <FiX size={24} />
                </button>

                <div className="p-8">
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500 shadow-lg border border-zinc-700">
                            <FaWhatsapp size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">{t.exitPopupTitle}</h3>
                        <p className="text-zinc-400 text-sm">{t.exitPopupText}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Phone Input */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 rtl:left-auto rtl:right-0 pl-3 rtl:pr-3 flex items-center pointer-events-none text-zinc-500">
                                <FiPhone />
                            </div>
                            <input 
                                type="tel" 
                                placeholder={t.quoteFormPhone} 
                                value={clientPhone}
                                onChange={(e) => setClientPhone(e.target.value)}
                                className="w-full bg-zinc-950 border border-zinc-700 focus:border-green-500 text-white rounded-xl py-3 pl-10 rtl:pl-4 rtl:pr-10 pr-4 focus:ring-1 focus:ring-green-500/20 transition-all outline-none placeholder-zinc-600" 
                                required 
                            />
                        </div>

                        {/* Support Number Selection */}
                        <div className="grid grid-cols-2 gap-3">
                            {supportOptions.map((option) => (
                                <label 
                                    key={option.number}
                                    className={`cursor-pointer border rounded-xl p-3 text-center transition-all ${selectedSupport === option.number ? 'bg-green-500/10 border-green-500 text-green-400' : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:bg-zinc-750'}`}
                                >
                                    <input 
                                        type="radio" 
                                        name="support" 
                                        value={option.number} 
                                        checked={selectedSupport === option.number} 
                                        onChange={() => setSelectedSupport(option.number)}
                                        className="sr-only"
                                    />
                                    <div className="text-[10px] font-bold uppercase tracking-wider mb-1">{option.name}</div>
                                    <div className="text-sm font-mono font-semibold" dir="ltr">{option.label}</div>
                                </label>
                            ))}
                        </div>

                        {/* Message Input */}
                        <div className="relative">
                            <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3 text-zinc-500">
                                <FiMessageSquare />
                            </div>
                            <textarea 
                                rows={3}
                                placeholder={t.quoteFormMessage}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full bg-zinc-950 border border-zinc-700 focus:border-green-500 text-white rounded-xl py-3 pl-10 rtl:pl-4 rtl:pr-10 pr-4 focus:ring-1 focus:ring-green-500/20 transition-all outline-none placeholder-zinc-600 resize-none"
                            ></textarea>
                        </div>

                        <button 
                            type="submit" 
                            className="w-full py-3.5 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl shadow-lg shadow-green-900/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                            <FaWhatsapp size={20} />
                            <span>{t.exitPopupCta}</span>
                        </button>
                    </form>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ExitIntentPopup;
