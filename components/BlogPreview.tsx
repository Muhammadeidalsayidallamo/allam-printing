import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import { blogPosts } from '../data/blogPosts';
import BlogCard from './BlogCard';
import type { Page } from '../types';
import StaggeredText from './StaggeredText';
import { FiArrowRight, FiBookOpen } from 'react-icons/fi';

interface BlogPreviewProps {
    onNavigate: (page: Page, data?: any) => void;
}

const BlogPreview: React.FC<BlogPreviewProps> = ({ onNavigate }) => {
    const { t, dir } = useContext(LanguageContext);
    const recentPosts = blogPosts.slice(0, 3);

    return (
        <section id="blog-preview" className="py-24 md:py-32 section-bg-alt relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-900/5 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-900/5 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-4">
                            <FiBookOpen />
                            {t.blogPageTitle}
                        </div>
                        <StaggeredText text={t.blogPreviewTitle} as="h2" className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight" />
                    </div>
                    
                    <button
                        onClick={() => onNavigate('blog')}
                        className="hidden md:inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors font-semibold group"
                    >
                        <span>{t.blogPreviewCta}</span>
                        <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-black transition-all">
                            <FiArrowRight className={`transform transition-transform ${dir === 'rtl' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                        </div>
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {recentPosts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="h-full"
                        >
                            <BlogCard post={post} onNavigate={onNavigate} />
                        </motion.div>
                    ))}
                </div>

                 <div className="text-center mt-12 md:hidden">
                    <button
                        onClick={() => onNavigate('blog')}
                        className="btn-secondary w-full"
                    >
                        {t.blogPreviewCta}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default BlogPreview;