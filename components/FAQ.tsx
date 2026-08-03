
import React, { useState, useContext, useMemo } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiSearch, FiPlus, FiMinus, FiHelpCircle, FiSettings, FiDroplet, FiCheckCircle, FiDollarSign, FiTruck, FiArrowUpRight, FiAward, FiMail, FiZap, FiX, FiCheck } from 'react-icons/fi';
import { FaWhatsapp, FaQuoteLeft, FaCrown, FaStar } from 'react-icons/fa';
import StaggeredText from './StaggeredText';

type FAQCategory = 'all' | 'workflow' | 'printMaterials' | 'orderExecution' | 'costPayment' | 'shippingDelivery';

const AccordionItem: React.FC<{ question: string; answer: string; index: number; isOpen: boolean; onClick: () => void }> = ({ question, answer, index, isOpen, onClick }) => {
    const contentId = `faq-content-${index}`;

    return (
        <motion.div 
            layout
            className={`group rounded-3xl border transition-all duration-500 ${
                isOpen 
                ? 'bg-zinc-900 border-sky-500 shadow-[0_20px_50px_rgba(14,165,233,0.15)] ring-1 ring-sky-500/20' 
                : 'bg-zinc-900/40 border-zinc-800/60 hover:border-zinc-600 hover:bg-zinc-900/60'
            }`}
        >
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-6 px-7 cursor-pointer focus:outline-none"
                aria-expanded={isOpen}
                aria-controls={contentId}
            >
                <div className="flex items-center gap-5">
                    <span className={`flex items-center justify-center w-10 h-10 rounded-2xl text-xs font-mono font-bold transition-all duration-500 ${
                        isOpen ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/40' : 'bg-zinc-800 text-zinc-500 group-hover:text-zinc-300'
                    }`}>
                        {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <h3 className={`text-base md:text-xl font-bold transition-colors duration-300 ${isOpen ? 'text-white' : 'text-zinc-400 group-hover:text-white'}`}>
                        {question}
                    </h3>
                </div>
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500 ${
                    isOpen ? 'bg-sky-500 border-sky-500 text-white rotate-180' : 'bg-transparent border-zinc-700 text-zinc-500 group-hover:border-zinc-500 group-hover:text-white'
                }`}>
                    {isOpen ? <FiMinus size={18} /> : <FiPlus size={18} />}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id={contentId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                        <div className="pb-8 px-7 pl-20 rtl:pl-7 rtl:pr-20 text-zinc-400 leading-relaxed text-base md:text-lg border-t border-white/5 pt-6 bg-zinc-900/20 backdrop-blur-sm whitespace-pre-wrap">
                           {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FAQ: React.FC = () => {
    const { t, language, dir } = useContext(LanguageContext);
    const [searchQuery, setSearchQuery] = useState('');
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [activeCategory, setActiveCategory] = useState<FAQCategory>('all');

    const categories = [
        { id: 'all', label: t.faqCategoryAll, icon: FiSearch },
        { id: 'workflow', label: t.faqCategoryWorkflow, icon: FiSettings },
        { id: 'printMaterials', label: t.faqCategoryPrintMaterials, icon: FiDroplet },
        { id: 'orderExecution', label: t.faqCategoryOrderExecution, icon: FiCheckCircle },
        { id: 'costPayment', label: t.faqCategoryCostPayment, icon: FiDollarSign },
        { id: 'shippingDelivery', label: t.faqCategoryShippingDelivery, icon: FiTruck },
    ];

    const getCategoryForIndex = (i: number): FAQCategory => {
        if (i <= 10) return 'workflow';
        if (i <= 20) return 'printMaterials';
        if (i <= 30) return 'orderExecution';
        if (i <= 40) return 'costPayment';
        return 'shippingDelivery';
    };

    const allFaqs = useMemo(() => {
        const data = [];
        for (let i = 1; i <= 50; i++) {
            const qKey = `faqQ${i}`;
            const aKey = `faqA${i}`;
            if (t[qKey] && t[aKey]) {
                data.push({ 
                    id: i, 
                    question: t[qKey], 
                    answer: t[aKey],
                    category: getCategoryForIndex(i)
                });
            }
        }
        return data;
    }, [t]);

    const filteredFaqs = useMemo(() => {
        let result = allFaqs;
        if (activeCategory !== 'all') {
            result = result.filter(item => item.category === activeCategory);
        }
        if (searchQuery) {
            result = result.filter(
                item => 
                    item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
        return result;
    }, [searchQuery, allFaqs, activeCategory]);

    return (
        <section id="faq" className="py-24 md:py-40 relative bg-black overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-40">
                <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white text-[11px] font-bold uppercase tracking-[0.3em] mb-8"
                    >
                        <FiHelpCircle className="text-sky-500" />
                        {language === 'ar' ? 'سؤال وجواب' : 'FAQ'}
                    </motion.div>
                    <StaggeredText text={t.faqTitle} as="h2" className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-8" />
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">{t.faqSubtitle}</p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative mb-12 group">
                        <div className="relative bg-zinc-900/90 backdrop-blur-2xl border border-zinc-800 rounded-[2rem] flex items-center p-2 shadow-2xl transition-all group-focus-within:border-sky-500/50">
                            <div className="pl-6 rtl:pl-0 rtl:pr-6 text-zinc-500"><FiSearch size={24} /></div>
                            <input 
                                type="text" 
                                placeholder={t.faqSearchPlaceholder}
                                className="w-full bg-transparent border-none text-white py-5 px-4 text-lg focus:ring-0 placeholder-zinc-700 outline-none"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <LayoutGroup>
                        <div className="flex flex-wrap justify-center gap-2 mb-16">
                            {categories.map((cat) => {
                                const isActive = activeCategory === cat.id;
                                return (
                                    <button
                                        key={cat.id}
                                        onClick={() => { setActiveCategory(cat.id as FAQCategory); setOpenIndex(null); }}
                                        className={`relative px-6 py-3 rounded-2xl text-sm font-bold transition-all duration-300 border ${
                                            isActive ? 'text-white border-transparent' : 'text-zinc-500 border-zinc-800 hover:text-zinc-300'
                                        }`}
                                    >
                                        {isActive && (
                                            <motion.div layoutId="activeTabBackground" className="absolute inset-0 bg-sky-500 rounded-2xl shadow-lg shadow-sky-500/30" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                                        )}
                                        <span className="relative z-10 flex items-center gap-2"><cat.icon size={16} />{cat.label}</span>
                                    </button>
                                )
                            })}
                        </div>
                    </LayoutGroup>

                    <div className="space-y-4 min-h-[400px]">
                        <AnimatePresence mode="popLayout">
                            {filteredFaqs.length > 0 ? (
                                filteredFaqs.map((item, idx) => (
                                    <AccordionItem 
                                        key={item.id} 
                                        index={item.id - 1} 
                                        question={item.question} 
                                        answer={item.answer} 
                                        isOpen={openIndex === item.id}
                                        onClick={() => setOpenIndex(openIndex === item.id ? null : item.id)}
                                    />
                                ))
                            ) : (
                                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-24 bg-zinc-900/30 rounded-[3rem] border border-dashed border-zinc-800">
                                    <FiZap size={48} className="text-zinc-700 mb-6" />
                                    <p className="text-zinc-500 text-lg mb-6">لم نجد أي نتائج تطابق بحثك..</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
