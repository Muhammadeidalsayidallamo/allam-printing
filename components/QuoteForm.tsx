
import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiSend, FiUploadCloud, FiUser, FiPhone, FiMail, FiMessageSquare, FiArrowLeft, FiEdit2 } from 'react-icons/fi';
import { FaWhatsapp, FaHeadset } from 'react-icons/fa';
import StaggeredText from './StaggeredText';

const fieldVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

const QuoteForm: React.FC = () => {
    const { t, dir } = useContext(LanguageContext);
    const [step, setStep] = useState<'form' | 'select-number'>('form');
    
    // Form State
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        printType: 'Screen Printing',
        quantity: '',
        message: ''
    });

    const supportNumbers = [
        { id: 1, number: '201012379950', label: '010 1237 9950', name: t.smartAssistDeptSupport },
        { id: 2, number: '201551659399', label: '015 5165 9399', name: t.smartAssistDeptSales },
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleNextStep = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('select-number');
    };

    const handleWhatsAppRedirect = (number: string) => {
        const text = `
*طلب عرض سعر جديد (من الموقع)* 📄
----------------------------
👤 *الاسم:* ${formData.fullName}
📱 *رقم الهاتف:* ${formData.phone}
📧 *الإيميل:* ${formData.email}
👕 *نوع الطباعة:* ${formData.printType}
🔢 *الكمية:* ${formData.quantity}
----------------------------
📝 *تفاصيل إضافية:*
${formData.message}
        `.trim();

        const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };
    
    const inputClasses = "w-full bg-zinc-800 border border-zinc-700 focus:border-sky-500 focus:ring-0 text-zinc-100 rounded-xl py-3.5 px-4 transition-colors outline-none placeholder-zinc-600";
    const labelClasses = "block text-xs font-bold text-zinc-400 mb-2 uppercase tracking-wider";

    return (
        <section className="py-20 md:py-28 section-bg-alt relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-900/10 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-900/10 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-12">
                    <StaggeredText text={t.quoteFormTitle} as="h2" className="text-4xl md:text-5xl font-extrabold text-white" />
                    <p className="mt-4 text-lg text-zinc-400">{t.quoteFormSubtitle}</p>
                </div>

                <div className="max-w-3xl mx-auto">
                    <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
                        {/* Progress Bar */}
                        <div className="h-1 w-full bg-zinc-800">
                            <motion.div 
                                className="h-full bg-gradient-to-r from-sky-500 to-green-500"
                                initial={{ width: "0%" }}
                                animate={{ width: step === 'form' ? "50%" : "100%" }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>

                        <div className="p-8 md:p-10">
                            <AnimatePresence mode="wait">
                                {step === 'form' ? (
                                    <motion.form 
                                        key="form"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.3 }}
                                        onSubmit={handleNextStep} 
                                        className="space-y-6"
                                    >
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className={labelClasses}>{t.quoteFormFullName}</label>
                                                <div className="relative">
                                                    <FiUser className="absolute top-4 left-4 rtl:left-auto rtl:right-4 text-zinc-500" />
                                                    <input 
                                                        type="text" 
                                                        name="fullName" 
                                                        required 
                                                        className={`${inputClasses} pl-10 rtl:pr-10 rtl:pl-4`} 
                                                        value={formData.fullName}
                                                        onChange={handleInputChange}
                                                        placeholder={t.quoteFormNamePlaceholder}
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className={labelClasses}>{t.quoteFormPhone}</label>
                                                <div className="relative">
                                                    <FiPhone className="absolute top-4 left-4 rtl:left-auto rtl:right-4 text-zinc-500" />
                                                    <input 
                                                        type="tel" 
                                                        name="phone" 
                                                        required 
                                                        className={`${inputClasses} pl-10 rtl:pr-10 rtl:pl-4`} 
                                                        value={formData.phone}
                                                        onChange={handleInputChange}
                                                        placeholder={t.quoteFormPhonePlaceholder}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className={labelClasses}>{t.quoteFormEmail}</label>
                                                <div className="relative">
                                                    <FiMail className="absolute top-4 left-4 rtl:left-auto rtl:right-4 text-zinc-500" />
                                                    <input 
                                                        type="email" 
                                                        name="email" 
                                                        className={`${inputClasses} pl-10 rtl:pr-10 rtl:pl-4`} 
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        placeholder="email@example.com"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className={labelClasses}>{t.quoteFormQuantity}</label>
                                                <input 
                                                    type="number" 
                                                    name="quantity" 
                                                    required 
                                                    className={inputClasses} 
                                                    value={formData.quantity}
                                                    onChange={handleInputChange}
                                                    placeholder="100"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className={labelClasses}>{t.quoteFormPrintType}</label>
                                            <select 
                                                name="printType" 
                                                className={`${inputClasses} appearance-none cursor-pointer`}
                                                value={formData.printType}
                                                onChange={handleInputChange}
                                            >
                                                <option value="Screen Printing">{t.quoteFormPrintTypeScreen}</option>
                                                <option value="DTF">{t.quoteFormPrintTypeDTF}</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className={labelClasses}>{t.quoteFormMessage}</label>
                                            <div className="relative">
                                                <FiMessageSquare className="absolute top-4 left-4 rtl:left-auto rtl:right-4 text-zinc-500" />
                                                <textarea 
                                                    name="message" 
                                                    rows={3} 
                                                    className={`${inputClasses} pl-10 rtl:pr-10 rtl:pl-4 resize-none`}
                                                    value={formData.message}
                                                    onChange={handleInputChange}
                                                    placeholder={t.quoteFormMessagePlaceholder}
                                                ></textarea>
                                            </div>
                                        </div>

                                        <button 
                                            type="submit" 
                                            className="w-full py-4 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl shadow-lg shadow-sky-900/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
                                        >
                                            <span>{t.quoteFormNextStep}</span>
                                            <FiArrowLeft className={`transform ${dir === 'rtl' ? '' : 'rotate-180'}`} />
                                        </button>
                                    </motion.form>
                                ) : (
                                    <motion.div
                                        key="select-number"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-center"
                                    >
                                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20">
                                            <FaWhatsapp className="text-green-500 text-3xl" />
                                        </div>
                                        
                                        <h3 className="text-2xl font-bold text-white mb-2">{t.quoteFormReadyTitle}</h3>
                                        <p className="text-zinc-400 mb-8 max-w-md mx-auto">
                                            {t.quoteFormReadySubtitle}
                                        </p>

                                        <div className="grid gap-4 max-w-md mx-auto mb-8">
                                            {supportNumbers.map((support) => (
                                                <button
                                                    key={support.id}
                                                    onClick={() => handleWhatsAppRedirect(support.number)}
                                                    className="group flex items-center justify-between p-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-green-500/50 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-green-900/10"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 group-hover:text-green-500 group-hover:bg-green-500/10 transition-colors">
                                                            <FaHeadset size={20} />
                                                        </div>
                                                        <div className="text-start">
                                                            <div className="font-bold text-white group-hover:text-green-400 transition-colors">{support.name}</div>
                                                            <div className="text-sm font-mono text-zinc-500" dir="ltr">{support.label}</div>
                                                        </div>
                                                    </div>
                                                    <FaWhatsapp className="text-zinc-600 group-hover:text-green-500 text-xl transition-colors transform group-hover:scale-110" />
                                                </button>
                                            ))}
                                        </div>

                                        <button 
                                            onClick={() => setStep('form')}
                                            className="text-zinc-500 hover:text-zinc-300 text-sm font-medium flex items-center justify-center gap-2 mx-auto transition-colors"
                                        >
                                            <FiEdit2 size={14} />
                                            {t.quoteFormReview}
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QuoteForm;
