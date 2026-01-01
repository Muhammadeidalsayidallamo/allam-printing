
import React, { useContext } from 'react';
import { LanguageContext } from '../App';
import { partners as allPartners } from '../data/partners';
import StaggeredText from './StaggeredText';
import { FaHandshake } from 'react-icons/fa';

const Partners: React.FC = () => {
    const { t } = useContext(LanguageContext);
    
    // Split partners into two rows for visual variety
    const half = Math.ceil(allPartners.length / 2);
    const firstRow = [...allPartners.slice(0, half), ...allPartners.slice(0, half), ...allPartners.slice(0, half)];
    const secondRow = [...allPartners.slice(half), ...allPartners.slice(half), ...allPartners.slice(half)];

    return (
        <section className="py-24 md:py-32 section-bg-dark border-t border-zinc-900 relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-sky-900/5 rounded-full blur-[120px] opacity-50"></div>
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-bold uppercase tracking-widest mb-6">
                        <FaHandshake className="text-sky-500" />
                        <span>{t.partnersTitle}</span>
                    </div>
                    <StaggeredText text={t.partnersTitle} as="h2" className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4" />
                    <p className="text-zinc-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">{t.partnersSubtitle}</p>
                </div>
                
                <div className="flex flex-col gap-10 relative">
                    {/* Gradient Masks for fading edges */}
                    <div className="absolute left-0 top-0 bottom-0 w-12 md:w-48 z-20 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent pointer-events-none"></div>
                    <div className="absolute right-0 top-0 bottom-0 w-12 md:w-48 z-20 bg-gradient-to-l from-zinc-950 via-zinc-950/80 to-transparent pointer-events-none"></div>

                    {/* First Row - Moving Left */}
                    <div className="flex overflow-hidden select-none group/slider mask-image-gradient">
                        <div className="flex items-center gap-6 md:gap-10 animate-scroll-left min-w-full group-hover/slider:pause py-4 will-change-transform">
                           {firstRow.map((partner, index) => (
                               <div key={`row1-${partner.id}-${index}`} className="flex-shrink-0 group/item relative">
                                   <div className="w-28 h-16 md:w-44 md:h-24 flex items-center justify-center p-4 md:p-6 bg-zinc-900/30 rounded-2xl border border-zinc-800/50 backdrop-blur-sm transition-all duration-500 group-hover/item:border-zinc-700 group-hover/item:bg-zinc-900 group-hover/item:shadow-[0_0_30px_rgba(0,0,0,0.3)] group-hover/item:-translate-y-1">
                                       <img 
                                           src={partner.logo} 
                                           alt={partner.name} 
                                           className="max-w-full max-h-full object-contain filter grayscale brightness-200 contrast-0 opacity-40 group-hover/item:filter-none group-hover/item:opacity-100 transition-all duration-500 transform group-hover/item:scale-110" 
                                           loading="lazy" 
                                           width="160"
                                           height="80"
                                           onError={(e) => {
                                               const target = e.target as HTMLImageElement;
                                               target.style.display = 'none';
                                               const parent = target.parentElement;
                                               if (parent) {
                                                   const text = document.createElement('span');
                                                   text.innerText = partner.name;
                                                   text.className = "text-zinc-500 text-sm font-bold text-center group-hover/item:text-white transition-colors uppercase tracking-wider";
                                                   parent.appendChild(text);
                                               }
                                           }}
                                        />
                                   </div>
                               </div>
                           ))}
                        </div>
                    </div>

                    {/* Second Row - Moving Right */}
                    <div className="flex overflow-hidden select-none group/slider mask-image-gradient">
                        <div className="flex items-center gap-6 md:gap-10 animate-scroll-right min-w-full group-hover/slider:pause py-4 will-change-transform">
                           {secondRow.map((partner, index) => (
                               <div key={`row2-${partner.id}-${index}`} className="flex-shrink-0 group/item relative">
                                   <div className="w-28 h-16 md:w-44 md:h-24 flex items-center justify-center p-4 md:p-6 bg-zinc-900/30 rounded-2xl border border-zinc-800/50 backdrop-blur-sm transition-all duration-500 group-hover/item:border-zinc-700 group-hover/item:bg-zinc-900 group-hover/item:shadow-[0_0_30px_rgba(0,0,0,0.3)] group-hover/item:-translate-y-1">
                                       <img 
                                           src={partner.logo} 
                                           alt={partner.name} 
                                           className="max-w-full max-h-full object-contain filter grayscale brightness-200 contrast-0 opacity-40 group-hover/item:filter-none group-hover/item:opacity-100 transition-all duration-500 transform group-hover/item:scale-110" 
                                           loading="lazy" 
                                           width="160"
                                           height="80"
                                           onError={(e) => {
                                               const target = e.target as HTMLImageElement;
                                               target.style.display = 'none';
                                               const parent = target.parentElement;
                                               if (parent) {
                                                   const text = document.createElement('span');
                                                   text.innerText = partner.name;
                                                   text.className = "text-zinc-500 text-sm font-bold text-center group-hover/item:text-white transition-colors uppercase tracking-wider";
                                                   parent.appendChild(text);
                                               }
                                           }}
                                        />
                                   </div>
                               </div>
                           ))}
                        </div>
                    </div>
                </div>

                 <style>{`
                    @keyframes scroll-left {
                      from { transform: translate3d(0,0,0); }
                      to { transform: translate3d(-50%,0,0); }
                    }
                    @keyframes scroll-right {
                      from { transform: translate3d(-50%,0,0); }
                      to { transform: translate3d(0,0,0); }
                    }
                    .animate-scroll-left {
                       animation: scroll-left 60s linear infinite;
                       width: max-content;
                    }
                    .animate-scroll-right {
                       animation: scroll-right 65s linear infinite;
                       width: max-content;
                    }
                    .group-hover\\/slider\\:pause:hover {
                        animation-play-state: paused;
                    }
                    /* GPU Acceleration */
                    .will-change-transform {
                        will-change: transform;
                        backface-visibility: hidden;
                        -webkit-backface-visibility: hidden;
                    }
                `}</style>
            </div>
        </section>
    );
};

export default Partners;
