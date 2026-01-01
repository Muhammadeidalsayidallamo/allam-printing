import React, { memo } from 'react';
import { motion, type Variants } from 'framer-motion';

const cardVariants: Variants = {
  offscreen: {
    y: 40,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.2,
      duration: 0.8,
    },
  },
};

const ServiceCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  bullets: string[];
}> = memo(({ icon, title, description, bullets }) => {
  return (
    <motion.div
      variants={cardVariants}
      className="group relative h-full"
    >
        {/* Glow Effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur-lg group-hover:blur-xl"></div>
        
        <div className="relative h-full bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col transition-transform duration-300 group-hover:-translate-y-1">
            <div className="w-14 h-14 bg-zinc-950 rounded-xl border border-zinc-800 flex items-center justify-center text-sky-500 mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            
            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-sky-400 transition-colors">{title}</h3>
            <p className="text-zinc-400 mb-8 leading-relaxed flex-grow">{description}</p>
            
            <div className="space-y-4">
                {bullets.map((bullet, index) => (
                <div key={index} className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-500/10 flex items-center justify-center mt-0.5 group-hover/item:bg-sky-500/20 transition-colors">
                        <svg className="w-3.5 h-3.5 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <span className="text-sm text-zinc-300 rtl:mr-3 ltr:ml-3 group-hover/item:text-white transition-colors">{bullet}</span>
                </div>
                ))}
            </div>
        </div>
    </motion.div>
  );
});

export default ServiceCard;