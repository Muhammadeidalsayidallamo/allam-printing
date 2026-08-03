
import React, { useContext, memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import type { BlogPost, Page } from '../types';
import { FiArrowRight, FiCalendar, FiUser, FiShare2, FiCheck } from 'react-icons/fi';
import Tilt from './Tilt';

interface BlogCardProps {
  post: BlogPost;
  onNavigate: (page: Page, data?: any) => void;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, onNavigate }) => {
  const { language, dir, t } = useContext(LanguageContext);
  const [copied, setCopied] = useState(false);

  const formattedDate = new Date(post.date).toLocaleDateString(language, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleShare = async (e: React.MouseEvent) => {
      e.stopPropagation();
      const url = window.location.href; // In a real routing app, this would be the specific post URL
      const shareData = {
          title: post.title[language],
          text: post.excerpt[language],
          url: url
      };

      if (navigator.share) {
          try {
              await navigator.share(shareData);
          } catch (err) {
              console.log('Error sharing', err);
          }
      } else {
          try {
              await navigator.clipboard.writeText(url);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
          } catch (err) {
              console.log('Error copying to clipboard', err);
          }
      }
  };

  return (
    <Tilt className="h-full">
      <div 
          className="group h-full relative cursor-pointer rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 shadow-lg hover:shadow-2xl"
          onClick={() => onNavigate('article', post)}
      >
        {/* Image Section */}
        <div className="relative h-64 overflow-hidden">
            <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-transparent transition-colors z-10"></div>
            <img 
                src={post.image} 
                alt={post.title[language]} 
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" 
                loading="lazy"
                width="400"
                height="256"
            />
            <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 z-20 flex gap-2">
                <span className="px-3 py-1.5 bg-black/60 backdrop-blur-md text-white text-xs font-bold rounded-lg border border-white/10 uppercase tracking-wider">
                    {post.category[language]}
                </span>
            </div>
            
            {/* Share Button */}
            <button 
                onClick={handleShare}
                className="absolute top-4 right-4 rtl:right-auto rtl:left-4 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-sky-500 hover:border-sky-500 transition-all"
                aria-label="Share"
            >
                <AnimatePresence mode="wait">
                    {copied ? (
                        <motion.div
                            key="check"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                        >
                            <FiCheck size={14} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="share"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                        >
                            <FiShare2 size={14} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </button>
        </div>

        {/* Content Section */}
        <div className="p-6 md:p-8 flex flex-col h-[calc(100%-16rem)]">
            <div className="flex items-center gap-4 text-xs text-zinc-500 font-medium mb-4">
                <div className="flex items-center gap-1.5">
                    <FiCalendar className="text-sky-500" />
                    <span>{formattedDate}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-zinc-700"></div>
                <div className="flex items-center gap-1.5">
                    <FiUser className="text-sky-500" />
                    <span>{post.author}</span>
                </div>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-white mb-3 leading-snug group-hover:text-sky-400 transition-colors line-clamp-2">
                {post.title[language]}
            </h3>
            
            <p className="text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                {post.excerpt[language]}
            </p>

            <div className="mt-auto pt-6 border-t border-zinc-800 flex items-center justify-between group/link">
                <span className="text-sm font-bold text-white group-hover/link:text-sky-400 transition-colors">
                    {t.readArticle}
                </span>
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover/link:bg-sky-500 group-hover/link:text-white transition-all">
                    <FiArrowRight className={`transform transition-transform ${dir === 'rtl' ? 'rotate-180 group-hover/link:-translate-x-1' : 'group-hover/link:translate-x-1'}`} />
                </div>
            </div>
        </div>
      </div>
    </Tilt>
  );
};

export default memo(BlogCard);
