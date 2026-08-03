import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiRefreshCw, FiSliders, FiEye, FiDownload, FiCheck } from 'react-icons/fi';

const PrintPressSimulator: React.FC = () => {
  const [activePlates, setActivePlates] = useState({
    cyan: true,
    magenta: true,
    yellow: true,
    black: true,
  });

  const [paperType, setPaperType] = useState<'coated' | 'uncoated' | 'metallic'>('coated');
  const [isPrinting, setIsPrinting] = useState(false);

  const togglePlate = (plate: keyof typeof activePlates) => {
    setActivePlates((prev) => ({ ...prev, [plate]: !prev[plate] }));
  };

  const resetPlates = () => {
    setActivePlates({ cyan: true, magenta: true, yellow: true, black: true });
  };

  const handleSimulatePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
    }, 1800);
  };

  const platesInfo = [
    { key: 'cyan' as const, name: 'السيريان (Cyan)', color: '#0ea5e9', label: 'C', code: '100, 0, 0, 0' },
    { key: 'magenta' as const, name: 'الماجنتا (Magenta)', color: '#ec4899', label: 'M', code: '0, 100, 0, 0' },
    { key: 'yellow' as const, name: 'الأصفر (Yellow)', color: '#eab308', label: 'Y', code: '0, 0, 100, 0' },
    { key: 'black' as const, name: 'الأسود (Key Black)', color: '#18181b', label: 'K', code: '0, 0, 0, 100' },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-zinc-950/70 border-y border-white/5">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-400 text-xs font-bold mb-4">
            <FiSliders className="text-sm animate-spin-slow" />
            محاكي الطباعة التفاعلي CMYK 4-COLOR
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            كيف تُطبَع أعمالك بأعلى دقة لونية؟
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            جرب بنفسك دمج آليات صفائح الأحبار الأربعة (Cyan, Magenta, Yellow, Black) لتكتشف قوة التناسق والتركيب المتوازن في مطبعة علام.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-5 bg-zinc-900/60 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FiEye className="text-sky-400" /> صفائح الأحبار (Ink Plates)
                </h3>
                <button
                  onClick={resetPlates}
                  className="text-xs text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1 transition-colors"
                >
                  <FiRefreshCw className="text-xs" /> إعادة الضبط
                </button>
              </div>

              <div className="space-y-3">
                {platesInfo.map((p) => {
                  const isChecked = activePlates[p.key];
                  return (
                    <button
                      key={p.key}
                      onClick={() => togglePlate(p.key)}
                      className={`w-full p-3.5 rounded-xl border flex items-center justify-between transition-all duration-300 ${
                        isChecked
                          ? 'bg-white/[0.06] border-white/20 text-white shadow-md'
                          : 'bg-zinc-900/40 border-white/5 text-zinc-500 opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs shadow-inner"
                          style={{
                            backgroundColor: p.color,
                            color: p.key === 'yellow' || p.key === 'cyan' ? '#000' : '#fff',
                          }}
                        >
                          {p.label}
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold">{p.name}</p>
                          <p className="text-[10px] text-zinc-400 font-mono">CMYK: {p.code}</p>
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                          isChecked ? 'bg-sky-500 border-sky-400 text-white' : 'border-zinc-700'
                        }`}
                      >
                        {isChecked && <FiCheck className="text-xs" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Paper Selection */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-xs font-bold text-zinc-300 mb-3">نوع الورق واللمسة النهائية:</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'coated', label: 'ورق كوشيه لامع' },
                    { id: 'uncoated', label: 'ورق فاخر مط' },
                    { id: 'metallic', label: 'بصمة ذهبية' },
                  ].map((paper) => (
                    <button
                      key={paper.id}
                      onClick={() => setPaperType(paper.id as any)}
                      className={`py-2 px-2 text-[11px] font-bold rounded-lg border text-center transition-all ${
                        paperType === paper.id
                          ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                          : 'bg-zinc-800/40 border-white/5 text-zinc-400 hover:border-white/15'
                      }`}
                    >
                      {paper.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action */}
              <button
                onClick={handleSimulatePrint}
                disabled={isPrinting}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white btn-primary flex items-center justify-center gap-2"
              >
                {isPrinting ? (
                  <>
                    <FiRefreshCw className="animate-spin text-base" /> جاري التمرير والطباعة...
                  </>
                ) : (
                  <>
                    <FiCheckCircle className="text-base" /> محاكاة سحب العينة الآن
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive Screen Preview */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl p-6 sm:p-8 glass-panel border border-white/15 shadow-2xl bg-zinc-900/80 backdrop-blur-2xl overflow-hidden min-h-[420px] flex flex-col justify-between">
              {/* Laser Print Scan Line */}
              <AnimatePresence>
                {isPrinting && (
                  <motion.div
                    initial={{ top: '0%' }}
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 1.8, ease: 'easeInOut' }}
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_#38bdf8] z-30 pointer-events-none"
                  />
                )}
              </AnimatePresence>

              {/* Header Badge inside card */}
              <div className="flex items-center justify-between mb-6 z-20">
                <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-3 py-1 rounded-md border border-sky-500/20">
                  LIVE CMYK PREVIEW
                </span>
                <span className="text-xs text-zinc-400 font-mono">
                  {Object.values(activePlates).filter(Boolean).length} / 4 Active Layers
                </span>
              </div>

              {/* Central Graphic Composition */}
              <div className="relative my-auto py-8 flex items-center justify-center">
                <div
                  className={`relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all duration-700 shadow-2xl ${
                    paperType === 'coated'
                      ? 'bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-white/20'
                      : paperType === 'uncoated'
                      ? 'bg-zinc-900 border border-zinc-700'
                      : 'bg-gradient-to-br from-amber-950/40 via-zinc-900 to-black border border-amber-500/40 shadow-amber-500/10'
                  }`}
                >
                  {/* Dynamic Layered Logo & Art */}
                  <div className="relative w-36 h-36 flex items-center justify-center mb-4">
                    {/* Cyan Layer */}
                    {activePlates.cyan && (
                      <div className="absolute inset-0 rounded-full border-4 border-sky-400/80 blur-[1px] transform -translate-x-3 -translate-y-2 mix-blend-screen animate-pulse" />
                    )}
                    {/* Magenta Layer */}
                    {activePlates.magenta && (
                      <div className="absolute inset-0 rounded-full border-4 border-pink-500/80 blur-[1px] transform translate-x-3 -translate-y-2 mix-blend-screen animate-pulse" />
                    )}
                    {/* Yellow Layer */}
                    {activePlates.yellow && (
                      <div className="absolute inset-0 rounded-full border-4 border-yellow-400/80 blur-[1px] transform translate-y-3 mix-blend-screen animate-pulse" />
                    )}
                    {/* Black Layer */}
                    {activePlates.black && (
                      <div className="absolute inset-0 rounded-full border-2 border-white/90 shadow-[0_0_15px_rgba(255,255,255,0.4)]" />
                    )}

                    <span className="text-3xl font-black text-white tracking-widest font-mono z-10">
                      ALLAM
                    </span>
                  </div>

                  <p className="text-xs font-bold text-white mb-1">مطبعة علام · Allam Printing</p>
                  <p className="text-[11px] text-zinc-400">دقة 2400 DPI - ألوان CMYK أصلية</p>
                </div>
              </div>

              {/* Footer info inside preview */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10 z-20 text-[11px] text-zinc-400">
                <span>نوع التغطية: <strong className="text-white">100% Spot UV Vector</strong></span>
                <span className="text-emerald-400 font-bold">جاهز للطباعة المباشرة ✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrintPressSimulator;
