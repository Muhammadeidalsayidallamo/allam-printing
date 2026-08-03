import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSliders, FiEye, FiZap, FiLayers, FiX } from 'react-icons/fi';

export type BgMode = 'cmyk' | 'cyber' | 'aurora';

interface BackgroundControlsProps {
  currentMode: BgMode;
  onModeChange: (mode: BgMode) => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
}

const BackgroundControls: React.FC<BackgroundControlsProps> = ({
  currentMode,
  onModeChange,
  speed,
  onSpeedChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const modes: { id: BgMode; name: string; icon: string; desc: string; color: string }[] = [
    {
      id: 'cmyk',
      name: 'أحبار CMYK 3D',
      icon: '💎',
      desc: 'مجسمات ملونة فاخرة مع انكسار زجاجي حقيقي',
      color: 'from-sky-500 to-pink-500',
    },
    {
      id: 'cyber',
      name: 'شبكة الطباعة الرقمية',
      icon: '⚡',
      desc: 'شبكة ليزر متطورة وتأثيرات أبعاد حركية',
      color: 'from-cyan-400 to-indigo-500',
    },
    {
      id: 'aurora',
      name: 'سديم الشفق الهادئ',
      icon: '🌌',
      desc: 'تدرجات مائية ناعمة لمظهر راقٍ وهادئ',
      color: 'from-purple-500 to-teal-400',
    },
  ];

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mb-4 w-72 sm:w-80 p-5 rounded-2xl glass-panel border border-white/10 shadow-2xl backdrop-blur-2xl bg-zinc-950/85 text-white"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <FiSliders className="text-sky-400 text-lg animate-pulse" />
                <h4 className="text-sm font-bold text-white">مؤثرات خلفية الموقع</h4>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="إغلاق"
              >
                <FiX />
              </button>
            </div>

            {/* Mode selection */}
            <div className="space-y-2.5 mb-5">
              <p className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">نمط الخلفية</p>
              {modes.map((m) => {
                const isActive = currentMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => onModeChange(m.id)}
                    className={`w-full text-right p-3 rounded-xl border transition-all duration-300 flex items-start gap-3 ${
                      isActive
                        ? 'bg-sky-500/15 border-sky-500/50 text-white shadow-lg shadow-sky-500/10'
                        : 'bg-white/[0.02] border-white/5 text-zinc-300 hover:bg-white/[0.06] hover:border-white/15'
                    }`}
                  >
                    <span className="text-xl leading-none mt-0.5">{m.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">{m.name}</span>
                        {isActive && <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />}
                      </div>
                      <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">{m.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Speed slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400 font-medium">سرعة وكثافة الحركة</span>
                <span className="text-sky-400 font-bold font-mono">{Math.round(speed * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="2.0"
                step="0.1"
                value={speed}
                onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full font-bold text-xs text-white glass-panel border border-sky-500/30 shadow-xl hover:border-sky-400 transition-all bg-zinc-900/90 backdrop-blur-xl"
        title="تخصيص تأثيرات الخلفية"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500" />
        </span>
        <FiLayers className="text-sky-400 text-base group-hover:rotate-180 transition-transform duration-500" />
        <span className="hidden sm:inline">مؤثرات الخلفية</span>
      </motion.button>
    </div>
  );
};

export default BackgroundControls;
