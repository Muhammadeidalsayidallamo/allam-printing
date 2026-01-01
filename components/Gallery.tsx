
import React, { useState, useContext, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { galleryImages as allImages } from '../data/galleryImages';
import type { GalleryCategory, GalleryImage } from '../types';
import StaggeredText from './StaggeredText';
import { FiSearch, FiArrowDown, FiFilter } from 'react-icons/fi';

const filters: { id: GalleryCategory; labelKey: string }[] = [
    { id: 'all', labelKey: 'galleryFilterAll' },
    { id: 't-shirts', labelKey: 'galleryFilterTshirts' },
    { id: 'hoodies', labelKey: 'galleryFilterHoodies' },
    { id: 'process', labelKey: 'galleryFilterProcess' },
    { id: 'bags', labelKey: 'galleryFilterBags' },
    { id: 'uniforms', labelKey: 'galleryFilterUniforms' },
];

interface GalleryProps {
    onImageClick: (image: GalleryImage) => void;
}

const Gallery: React.FC<GalleryProps> = ({ onImageClick }) => {
    const { t, language } = useContext(LanguageContext);
    const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
    // Reduced initial count for better mobile performance
    const [visibleCount, setVisibleCount] = useState(8);

    const filteredImages = useMemo(() => {
        if (activeFilter === 'all') return allImages;
        return allImages.filter(image => image.category === activeFilter);
    }, [activeFilter]);
    
    const imagesToShow = filteredImages.slice(0, visibleCount);
    
    const loadMore = () => {
        setVisibleCount(prev => prev + 8);
    };

    return (
        <section id="gallery" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-sky-900/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col items-center text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
                        <FiFilter size={12} className="text-sky-500" />
                        {t.navGallery}
                    </div>
                    <StaggeredText text={t.galleryTitle} as="h2" className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4" />
                    <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">{t.gallerySubtitle}</p>
                </div>
                
                {/* Modern Filters */}
                <div className="flex justify-center mb-12">
                    <div className="flex flex-wrap justify-center gap-2 bg-zinc-900/50 p-2 rounded-2xl border border-zinc-800 backdrop-blur-md">
                        {filters.map(filter => (
                            <button
                                key={filter.id}
                                onClick={() => { setActiveFilter(filter.id); setVisibleCount(8); }}
                                className={`relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                                    activeFilter === filter.id
                                        ? 'text-white'
                                        : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
                                }`}
                            >
                                {activeFilter === filter.id && (
                                    <motion.div
                                        layoutId="activeFilter"
                                        className="absolute inset-0 bg-zinc-800 rounded-xl border border-zinc-700 shadow-lg"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{t[filter.labelKey as keyof typeof t]}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Masonry Layout - Optimized for Mobile (1 col xs, 2 col sm) */}
                <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                    <AnimatePresence mode="popLayout">
                        {imagesToShow.map((image) => (
                            <motion.div
                                layout
                                key={image.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                className="break-inside-avoid will-change-transform"
                                onClick={() => onImageClick(image)}
                            >
                                <div className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-zinc-900 border border-zinc-800 cursor-zoom-in">
                                    <div className="absolute inset-0 bg-zinc-800/20 z-10 transition-opacity duration-500 group-hover:opacity-0 pointer-events-none"></div>
                                    <img 
                                        src={image.src} 
                                        alt={image.title[language]} 
                                        width="400"
                                        height="400"
                                        className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110 filter brightness-90 group-hover:brightness-100" 
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    
                                    {/* Overlay Content - Hidden on mobile to keep it clean, visible on hover desktop */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 md:p-6 z-20">
                                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hidden md:block">
                                            <span className="inline-block px-2 py-1 bg-sky-500/20 border border-sky-500/30 text-sky-400 text-[10px] font-bold uppercase tracking-wider rounded-md mb-2 backdrop-blur-sm">
                                                {image.type}
                                            </span>
                                            <p className="text-white font-bold text-lg leading-tight">{image.title[language]}</p>
                                        </div>
                                    </div>

                                    {/* Icon */}
                                    <div className="absolute top-2 right-2 rtl:right-auto rtl:left-2 md:top-4 md:right-4 md:rtl:left-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
                                        <div className="w-8 h-8 md:w-10 md:h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20">
                                            <FiSearch size={14} className="md:w-5 md:h-5" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {!imagesToShow.length && (
                    <div className="text-center py-20 bg-zinc-900/30 rounded-3xl border border-zinc-800 mt-8">
                        <p className="text-zinc-500">No images found for this category.</p>
                    </div>
                )}

                {visibleCount < filteredImages.length && (
                    <div className="text-center mt-16">
                        <button
                            onClick={loadMore}
                            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-white rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-sky-900/20"
                        >
                            <span className="font-semibold tracking-wide">{t.galleryLoadMore}</span>
                            <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-colors">
                                <FiArrowDown className="transition-transform group-hover:translate-y-0.5" size={14} />
                            </div>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;
