import React, { memo } from 'react';
import { motion, type Variants } from 'framer-motion';
import Tilt3DCard from './Tilt3DCard';

const cardVariants: Variants = {
  offscreen: {
    y: 40,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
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
  index?: number;
}> = memo(({ icon, title, description, bullets, index = 0 }) => {
  const isScreenPrint = index === 0;

  const glowGradient = isScreenPrint
    ? 'from-pink-500 via-purple-500 to-indigo-500'
    : 'from-cyan-400 via-sky-500 to-blue-600';

  const glowColor = isScreenPrint
    ? 'rgba(236, 72, 153, 0.2)'
    : 'rgba(14, 165, 233, 0.2)';

  const iconColor = isScreenPrint ? 'text-pink-400' : 'text-cyan-400';
  const textHoverColor = isScreenPrint ? 'group-hover:text-pink-300' : 'group-hover:text-cyan-300';
  const bulletBg = isScreenPrint
    ? 'bg-pink-500/15 group-hover/item:bg-pink-500/30'
    : 'bg-cyan-500/15 group-hover/item:bg-cyan-500/30';
  const checkColor = isScreenPrint ? 'text-pink-400' : 'text-cyan-400';

  return (
    <motion.div variants={cardVariants} className="group relative h-full">
      <Tilt3DCard glowColor={glowColor} className="h-full">
        {/* Glow Border Effect */}
        <div
          className={`absolute -inset-0.5 bg-gradient-to-r ${glowGradient} rounded-2xl opacity-30 group-hover:opacity-100 transition duration-500 blur-md group-hover:blur-xl`}
        />

        <div className="relative h-full bg-zinc-950/70 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-8 flex flex-col transition-all duration-300 group-hover:border-white/20 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div
              className={`w-16 h-16 bg-zinc-900/90 rounded-2xl border border-zinc-700/60 flex items-center justify-center ${iconColor} shadow-inner group-hover:scale-110 transition-transform duration-300`}
            >
              {icon}
            </div>
            <span className="px-3 py-1 text-[11px] font-bold tracking-wider rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-400 group-hover:text-white transition-colors">
              {isScreenPrint ? 'الأكثر طلبًا' : 'دقة تصويرية'}
            </span>
          </div>

          <h3 className={`text-2xl font-bold mb-3 text-white ${textHoverColor} transition-colors`}>
            {title}
          </h3>
          <p className="text-zinc-300 mb-8 leading-relaxed flex-grow text-sm md:text-base font-light">
            {description}
          </p>

          <div className="space-y-3.5 pt-4 border-t border-zinc-800/60">
            {bullets.map((bullet, idx) => (
              <div key={idx} className="flex items-center group/item">
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full ${bulletBg} flex items-center justify-center transition-colors shadow-sm`}
                >
                  <svg
                    className={`w-3.5 h-3.5 ${checkColor}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-sm text-zinc-300 rtl:mr-3 ltr:ml-3 group-hover/item:text-white transition-colors">
                  {bullet}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Tilt3DCard>
    </motion.div>
  );
});

export default ServiceCard;