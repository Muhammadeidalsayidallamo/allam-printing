import React, { useContext, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight, FiSend, FiTag, FiLayers, FiCheckCircle } from 'react-icons/fi';
import { LanguageContext } from '../App';
import type { GalleryImage } from '../types';
import { galleryImages as allImages } from '../data/galleryImages';
import Tilt3DCard from './Tilt3DCard';

interface GalleryModalProps {
  selectedImage: GalleryImage;
  onClose: () => void;
  onNavigate: (newImage: GalleryImage) => void;
}

const backdropVariants: Variants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
};

const modalVariants: Variants = {
  hidden: { scale: 0.85, opacity: 0, y: 20 },
  visible: { scale: 1, opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
};

const GalleryModal: React.FC<GalleryModalProps> = ({ selectedImage, onClose, onNavigate }) => {
    const { t, language } = useContext(LanguageContext);

    const currentIndex = allImages.findIndex(img => img.id === selectedImage.id);

    const navigate = useCallback((direction: 'next' | 'prev') => {
        let nextIndex;
        if (direction === 'next') {
            nextIndex = (currentIndex + 1) % allImages.length;
        } else {
            nextIndex = (currentIndex - 1 + allImages.length) % allImages.length;
        }
        onNavigate(allImages[nextIndex]);
    }, [currentIndex, onNavigate]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') navigate(language === 'ar' ? 'prev' : 'next');
            if (e.key === 'ArrowLeft') navigate(language === 'ar' ? 'next' : 'prev');
            if (e.key === 'Escape') onClose();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [navigate, onClose, language]);

    const titleText = selectedImage.title[language] || selectedImage.title['ar'];

    const handleWhatsAppOrder = () => {
        const message = encodeURIComponent(`مرحباً مطبعة علام، أرغب في الاستفسار عن تنفيذ التصميم الملهم (رقم #${selectedImage.id}: ${titleText}) - التقنية: ${selectedImage.type}`);
        window.open(`https://wa.me/201009893998?text=${message}`, '_blank');
    };

    return (
        <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-3 sm:p-6 backdrop-blur-xl overflow-y-auto"
            onClick={onClose}
        >
            <motion.div
                variants={modalVariants}
                className="relative w-full max-w-4xl bg-zinc-900/95 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-2xl my-auto text-zinc-100"
                onClick={e => e.stopPropagation()}
            >
                {/* Close Button */}
                <button 
                    onClick={onClose} 
                    className="absolute top-4 right-4 rtl:right-auto rtl:left-4 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white/80 hover:text-white flex items-center justify-center border border-white/10 transition-all backdrop-blur-md"
                    aria-label="Close"
                >
                    <FiX size={22} />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                    {/* 3D Image Display Container */}
                    <div className="md:col-span-7 bg-zinc-950/80 p-4 sm:p-8 flex items-center justify-center min-h-[320px] md:min-h-[480px] border-b md:border-b-0 md:border-r rtl:md:border-r-0 rtl:md:border-l border-zinc-800/80">
                        <Tilt3DCard maxTilt={12} glowColor="rgba(56, 189, 248, 0.25)" className="w-full max-w-md">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedImage.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.25 }}
                                    className="relative overflow-hidden rounded-2xl shadow-2xl border border-zinc-800 bg-zinc-900 group"
                                >
                                    <img
                                        src={selectedImage.src}
                                        alt={titleText}
                                        className="w-full h-auto max-h-[60vh] object-contain mx-auto"
                                    />
                                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-sky-400 border border-sky-500/30">
                                        #{selectedImage.id}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </Tilt3DCard>
                    </div>

                    {/* Metadata & Actions Sidebar */}
                    <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between h-full">
                        <div>
                            {/* Type Badge */}
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-extrabold uppercase tracking-wider mb-4">
                                <FiLayers size={13} />
                                <span>{selectedImage.type}</span>
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-4">
                                {titleText}
                            </h3>

                            {/* Details List */}
                            <div className="space-y-3 mb-6 text-sm text-zinc-300">
                                <div className="flex items-center gap-2">
                                    <FiCheckCircle size={16} className="text-emerald-400 shrink-0" />
                                    <span>تنفيذ عالي الجودة بمطبعة علام</span>
                                </div>
                                {selectedImage.printTechnique && (
                                    <div className="flex items-center gap-2">
                                        <FiTag size={16} className="text-sky-400 shrink-0" />
                                        <span>تقنية الطباعة: {selectedImage.printTechnique}</span>
                                    </div>
                                )}
                                {selectedImage.materialNote && (
                                    <div className="flex items-center gap-2">
                                        <FiCheckCircle size={16} className="text-sky-400 shrink-0" />
                                        <span>الخامة المقترحة: {selectedImage.materialNote[language] || selectedImage.materialNote['ar']}</span>
                                    </div>
                                )}
                            </div>

                            {/* Tags list */}
                            {selectedImage.tags && selectedImage.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 mb-8">
                                    {selectedImage.tags.map((tag, i) => (
                                        <span key={i} className="px-2.5 py-1 bg-zinc-800 text-zinc-400 text-xs rounded-md border border-zinc-700/50">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Order WhatsApp Action */}
                        <div className="mt-4 pt-6 border-t border-zinc-800/80">
                            <button
                                onClick={handleWhatsAppOrder}
                                className="w-full py-4 px-6 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold rounded-2xl flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-950/50 hover:scale-[1.02] transition-all"
                            >
                                <FiSend size={18} />
                                <span>{t.galleryOrderSimilar || 'اطلب مثل هذا التصميم عبر الواتساب'}</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Navigation Arrows */}
                <button 
                    onClick={(e) => { e.stopPropagation(); navigate('prev'); }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/60 hover:bg-black/90 p-3 rounded-full transition-all border border-white/10 backdrop-blur-md z-20"
                    aria-label={t.galleryPrev}
                >
                    {language === 'ar' ? <FiChevronRight size={24} /> : <FiChevronLeft size={24} />}
                </button>

                <button 
                    onClick={(e) => { e.stopPropagation(); navigate('next'); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/60 hover:bg-black/90 p-3 rounded-full transition-all border border-white/10 backdrop-blur-md z-20"
                    aria-label={t.galleryNext}
                >
                    {language === 'ar' ? <FiChevronLeft size={24} /> : <FiChevronRight size={24} />}
                </button>
            </motion.div>
        </motion.div>
    );
};

export default GalleryModal;
