
import React, { useContext, useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../App';
import { blogPosts } from '../data/blogPosts';
import BlogCard from './BlogCard';
import type { Page } from '../types';
import BlogCardSkeleton from './skeletons/BlogCardSkeleton';
import { FiSearch, FiFrown } from 'react-icons/fi';

interface BlogPageProps {
    onNavigate: (page: Page, data?: any) => void;
}

const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
    const { t, language } = useContext(LanguageContext);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 500);
        return () => clearTimeout(timer);
    }, []);

    const filteredPosts = useMemo(() => {
        if (!searchQuery) return blogPosts;
        const lowerQuery = searchQuery.toLowerCase();
        return blogPosts.filter(post => 
            post.title[language].toLowerCase().includes(lowerQuery) ||
            post.excerpt[language].toLowerCase().includes(lowerQuery) ||
            post.category[language].toLowerCase().includes(lowerQuery)
        );
    }, [searchQuery, language]);

    return (
        <div className="py-20 md:py-28 pt-40 md:pt-48 section-bg-light min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white">{t.blogPageTitle}</h1>
                    <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto">{t.blogPageSubtitle}</p>
                    
                    {/* Search Bar */}
                    <div className="max-w-xl mx-auto mt-10 relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                        <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center shadow-lg transition-colors focus-within:border-sky-500/50">
                            <div className="pl-5 rtl:pl-0 rtl:pr-5 text-zinc-500">
                                <FiSearch size={20} />
                            </div>
                            <input 
                                type="text" 
                                placeholder={t.faqSearchPlaceholder}
                                className="w-full bg-transparent border-none text-white py-4 px-4 focus:ring-0 placeholder-zinc-600 outline-none"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </motion.div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {isLoading ? (
                        [...Array(3)].map((_, i) => <BlogCardSkeleton key={i} />)
                    ) : (
                        <AnimatePresence mode="popLayout">
                            {filteredPosts.length > 0 ? (
                                filteredPosts.map((post, index) => (
                                    <motion.div
                                        key={post.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        <BlogCard post={post} onNavigate={onNavigate} />
                                    </motion.div>
                                ))
                            ) : (
                                <motion.div 
                                    initial={{ opacity: 0 }} 
                                    animate={{ opacity: 1 }}
                                    className="col-span-full text-center py-20"
                                >
                                    <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-600">
                                        <FiFrown size={40} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
                                    <p className="text-zinc-500">Try adjusting your search terms.</p>
                                    <button 
                                        onClick={() => setSearchQuery('')}
                                        className="mt-4 text-sky-400 hover:text-sky-300 text-sm font-bold"
                                    >
                                        Clear Search
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BlogPage;
