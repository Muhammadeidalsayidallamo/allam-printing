import React, { useState, useContext, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { galleryImages as allImages } from '../data/galleryImages';
import type { GalleryCategory, GalleryImage } from '../types';
import StaggeredText from './StaggeredText';
import Tilt3DCard from './Tilt3DCard';
import { FiSearch, FiArrowDown, FiFilter, FiHeart, FiMaximize2, FiSend, FiX, FiStar, FiCheck } from 'react-icons/fi';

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
    onOrderDesign?: (image: GalleryImage) => void;
}

const Gallery: React.FC<GalleryProps> = ({ onImageClick, onOrderDesign }) => {
    const { t, language } = useContext(LanguageContext);
    const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
    const [visibleCount, setVisibleCount] = useState(12);
    const [favorites, setFavorites] = useState<number[]>(() => {
        try {
            const saved = localStorage.getItem('gallery_favorites');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('gallery_favorites', JSON.stringify(favorites));
        } catch (e) {
            // ignore
        }
    }, [favorites]);

    const toggleFavorite = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        setFavorites(prev => 
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    // Calculate category counts
    const categoryCounts = useMemo(() => {
        const counts: Record<string, number> = { all: allImages.length };
        allImages.forEach(img => {
            counts[img.category] = (counts[img.category] || 0) + 1;
        });
        return counts;
    }, []);

    const filteredImages = useMemo(() => {
        return allImages.filter(image => {
            // Category filter
            if (activeFilter !== 'all' && image.category !== activeFilter) {
                return false;
            }
            // Favorites filter
            if (showFavoritesOnly && !favorites.includes(image.id)) {
                return false;
            }
            // Search query filter
            if (searchQuery.trim()) {
                const query = searchQuery.toLowerCase().trim();
                const titleText = (image.title[language] || image.title['ar'] || '').toLowerCase();
                const typeText = (image.type || '').toLowerCase();
                const categoryText = (image.category || '').toLowerCase();
                const tagsText = (image.tags || []).join(' ').toLowerCase();

                return titleText.includes(query) || typeText.includes(query) || categoryText.includes(query) || tagsText.includes(query);
            }

            return true;
        });
    }, [activeFilter, showFavoritesOnly, searchQuery, language, favorites]);
    
    const imagesToShow = filteredImages.slice(0, visibleCount);
    
    const loadMore = () => {
        setVisibleCount(prev => prev + 12);
    };

    return (
        <section id="gallery" className="py-24 md:py-32 bg-zinc-950 relative overflow-hidden text-zinc-100">
            {/* Background Ambient Glows */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-tr from-sky-950/20 via-sky-600/10 to-indigo-900/20 blur-[140px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-emerald-950/20 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header Section */}
                <div className="flex flex-col items-center text-center mb-14">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-gradient-to-r from-sky-500/10 via-sky-400/20 to-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-extrabold uppercase tracking-wider mb-6 backdrop-blur-md shadow-lg shadow-sky-950/40"
                    >
                        <FiStar size={14} className="text-sky-400 animate-pulse fill-sky-400/30" />
                        <span>{t.navGallery || 'معرض الأفكار والتصاميم'}</span>
                    </motion.div>

                    <StaggeredText 
                        text={t.galleryTitle || 'معرض الأفكار والتصاميم'} 
                        as="h2" 
                        className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-zinc-400 tracking-tight mb-5" 
                    />
                    
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium"
                    >
                        {t.gallerySubtitle || 'دي مجموعة أفكار وتصميمات عشان نلهمك ونساعدك تختار الاستايل اللي يناسب مشروعك.'}
                    </motion.p>
                </div>

                {/* Controls: Search & Category Filter */}
                <div className="flex flex-col gap-6 mb-12 items-center">
                    {/* Search Bar */}
                    <div className="relative w-full max-w-xl">
                        <div className="absolute inset-y-0 right-0 rtl:right-0 rtl:left-auto left-auto rtl:pr-4 pr-4 flex items-center pointer-events-none text-zinc-400">
                            <FiSearch size={18} />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(12); }}
                            placeholder={t.gallerySearchPlaceholder || 'ابحث عن فكرة، نوع طباعة، أو كود التصميم...'}
                            className="w-full py-3.5 pr-11 pl-11 rtl:pr-11 rtl:pl-11 bg-zinc-900/80 border border-zinc-800 focus:border-sky-500/80 rounded-2xl text-white placeholder-zinc-500 focus:outline-none focus:ring-4 focus:ring-sky-500/20 backdrop-blur-xl transition-all shadow-inner text-sm md:text-base"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute inset-y-0 left-0 rtl:left-0 rtl:right-auto right-auto pl-4 rtl:pl-4 flex items-center text-zinc-400 hover:text-white transition-colors"
                            >
                                <FiX size={16} />
                            </button>
                        )}
                    </div>

                    {/* Filter Pills & Favorite Toggle */}
                    <div className="flex flex-wrap justify-center items-center gap-2.5 bg-zinc-900/60 p-2 rounded-2xl border border-zinc-800/80 backdrop-blur-xl shadow-xl max-w-full">
                        {filters.map(filter => {
                            const count = categoryCounts[filter.id] || 0;
                            const isActive = activeFilter === filter.id && !showFavoritesOnly;
                            return (
                                <button
                                    key={filter.id}
                                    onClick={() => { 
                                        setActiveFilter(filter.id); 
                                        setShowFavoritesOnly(false); 
                                        setVisibleCount(12); 
                                    }}
                                    className={`relative px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                                        isActive
                                            ? 'text-white shadow-md'
                                            : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeFilterBg"
                                            className="absolute inset-0 bg-gradient-to-r from-sky-600 to-sky-500 rounded-xl shadow-lg shadow-sky-950/60"
                                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative z-10">{t[filter.labelKey as keyof typeof t] || filter.id}</span>
                                    <span className={`relative z-10 px-2 py-0.5 text-[10px] rounded-full font-extrabold ${
                                        isActive ? 'bg-white/20 text-white' : 'bg-zinc-800 text-zinc-500'
                                    }`}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}

                        {/* Favorites Button */}
                        <button
                            onClick={() => { 
                                setShowFavoritesOnly(!showFavoritesOnly); 
                                setVisibleCount(12); 
                            }}
                            className={`relative px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all duration-300 flex items-center gap-2 border ${
                                showFavoritesOnly
                                    ? 'bg-rose-600 border-rose-500 text-white shadow-lg shadow-rose-950/50'
                                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-rose-400 hover:bg-zinc-800/50'
                            }`}
                        >
                            <FiHeart size={14} className={showFavoritesOnly ? 'fill-white' : ''} />
                            <span>{t.galleryFavoritesOnly || 'المفضلة'}</span>
                            <span className="px-1.5 py-0.5 text-[10px] rounded-full font-bold bg-white/20 text-white">
                                {favorites.length}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Filter Results Info */}
                <div className="flex justify-between items-center mb-8 px-2 text-xs md:text-sm text-zinc-400 border-b border-zinc-900 pb-4">
                    <div>
                        <span>{t.galleryItemsFound || 'تصميم ملهم'}: </span>
                        <strong className="text-white font-bold">{filteredImages.length}</strong>
                    </div>
                    {showFavoritesOnly && (
                        <span className="text-rose-400 font-medium">
                            تم تفعيل عرض المفضلات فقط ({favorites.length})
                        </span>
                    )}
                </div>

                {/* 3D Masonry Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                        {imagesToShow.map((image) => {
                            const isFav = favorites.includes(image.id);
                            return (
                                <motion.div
                                    layout
                                    key={image.id}
                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                    className="will-change-transform"
                                >
                                    <Tilt3DCard maxTilt={10} glowColor="rgba(14, 165, 233, 0.2)">
                                        <div 
                                            className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800/80 shadow-xl cursor-pointer"
                                            onClick={() => onImageClick(image)}
                                        >
                                            {/* Image */}
                                            <div className="relative aspect-square overflow-hidden bg-zinc-950">
                                                <img 
                                                    src={image.src} 
                                                    alt={image.title[language] || image.title['ar']} 
                                                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 filter brightness-95 group-hover:brightness-100" 
                                                    loading="lazy"
                                                    decoding="async"
                                                />
                                                
                                                {/* Top Badges: Technique & Favorite Button */}
                                                <div className="absolute top-3 inset-x-3 flex items-center justify-between z-20">
                                                    <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 text-sky-300 text-[11px] font-extrabold uppercase tracking-wider rounded-lg shadow-lg">
                                                        {image.type}
                                                    </span>

                                                    <button
                                                        onClick={(e) => toggleFavorite(e, image.id)}
                                                        className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all ${
                                                            isFav 
                                                                ? 'bg-rose-600/90 border-rose-500 text-white shadow-lg shadow-rose-950/50 scale-110' 
                                                                : 'bg-black/40 border-white/10 text-white/70 hover:text-white hover:bg-black/70'
                                                        }`}
                                                        aria-label="Favorite"
                                                    >
                                                        <FiHeart size={16} className={isFav ? 'fill-white' : ''} />
                                                    </button>
                                                </div>

                                                {/* Hover Glass Gradient Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 z-20">
                                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                        <h3 className="text-white font-extrabold text-base md:text-lg leading-snug mb-3">
                                                            {image.title[language] || image.title['ar']}
                                                        </h3>

                                                        {/* Action Buttons inside Card Hover */}
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    onImageClick(image);
                                                                }}
                                                                className="flex-1 py-2 px-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 backdrop-blur-md transition-colors"
                                                            >
                                                                <FiMaximize2 size={13} />
                                                                <span>تكبير</span>
                                                            </button>

                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    if (onOrderDesign) {
                                                                        onOrderDesign(image);
                                                                    } else {
                                                                        onImageClick(image);
                                                                    }
                                                                }}
                                                                className="flex-1 py-2 px-3 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-sky-950"
                                                            >
                                                                <FiSend size={13} />
                                                                <span>{t.galleryOrderSimilar || 'اطلب مثله'}</span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Bottom Card Title Bar (Visible on mobile/default) */}
                                            <div className="p-3.5 bg-zinc-900 border-t border-zinc-800/80 flex items-center justify-between">
                                                <p className="text-xs md:text-sm font-bold text-zinc-300 truncate max-w-[80%]">
                                                    {image.title[language] || image.title['ar']}
                                                </p>
                                                <span className="text-[10px] text-zinc-500 uppercase font-semibold">
                                                    #{image.id}
                                                </span>
                                            </div>
                                        </div>
                                    </Tilt3DCard>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Empty State */}
                {!filteredImages.length && (
                    <div className="text-center py-20 bg-zinc-900/40 rounded-3xl border border-zinc-800/80 mt-8 backdrop-blur-md">
                        <FiFilter size={48} className="mx-auto text-zinc-600 mb-4" />
                        <p className="text-zinc-400 font-bold text-lg mb-1">لم يتم العثور على أفكار تطابق بحثك</p>
                        <p className="text-zinc-600 text-sm">جرب البحث بكلمات مختلفة أو اختيار قسم آخر</p>
                    </div>
                )}

                {/* Load More Button */}
                {visibleCount < filteredImages.length && (
                    <div className="text-center mt-16">
                        <button
                            onClick={loadMore}
                            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-zinc-900 to-zinc-800 hover:from-sky-900/40 hover:to-sky-800/40 border border-zinc-800 hover:border-sky-500/50 text-white rounded-full transition-all duration-300 shadow-xl hover:shadow-sky-950/50 hover:scale-105"
                        >
                            <span className="font-bold tracking-wide text-sm md:text-base">
                                {t.galleryLoadMore || 'عرض المزيد من الأفكار والتصاميم'}
                            </span>
                            <div className="w-7 h-7 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-colors">
                                <FiArrowDown className="transition-transform group-hover:translate-y-0.5" size={15} />
                            </div>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;
