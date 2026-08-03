import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiExternalLink, FiGlobe, FiArrowUpRight, FiCompass, FiZap } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import Tilt3DCard from './Tilt3DCard';

interface ExternalMockupTool {
  name: string;
  category: string;
  badge: string;
  description: string;
  url: string;
  glowColor: string;
  accentGradient: string;
}

const DesignVisualizer: React.FC = () => {
  const { language, dir } = useContext(LanguageContext);

  const tools: ExternalMockupTool[] = [
    {
      name: 'Placeit by Envato',
      category: language === 'ar' ? 'موك أب واقعي بفوتوسيشن' : 'Photorealistic Mockups',
      badge: language === 'ar' ? 'الأشهر عالميًا' : 'Most Popular',
      description:
        language === 'ar'
          ? 'موقع متخصص في عمل موك أب (Mockup) واقعي، بترفع تصميمك وبيحطه على صورة شخص لابس التيشرت أو المنتج، فيه آلاف القوالب الجاهزة بس محتاج اشتراك للجودة الكاملة.'
          : 'Specialized in photorealistic mockups on models. Upload your artwork to see it on real people and products.',
      url: 'https://placeit.net',
      glowColor: 'rgba(236, 72, 153, 0.2)',
      accentGradient: 'from-pink-500 to-rose-600',
    },
    {
      name: 'Printful',
      category: language === 'ar' ? 'منصة طباعة وتعاينة ثلاثية الأبعاد' : '3D Preview & Print on Demand',
      badge: language === 'ar' ? 'موصى به جدًا' : 'Recommended',
      description:
        language === 'ar'
          ? 'منصة طباعة عند الطلب (Print on Demand)، غير إنها بتعمل موك أب لتصميمك على تيشرتات وبناطيل وهوديز، بتقدر كمان تطبع فعليًا وتشحن المنتج أو تربطه بمتجر بيع.'
          : 'Print on Demand platform providing rich mockups for t-shirts, hoodies, and pants with direct printing capability.',
      url: 'https://www.printful.com',
      glowColor: 'rgba(14, 165, 233, 0.2)',
      accentGradient: 'from-sky-400 to-blue-600',
    },
    {
      name: 'Printify',
      category: language === 'ar' ? 'مكتبة ملابس وموردين متعددين' : 'Multi-Supplier Mockup Catalog',
      badge: language === 'ar' ? 'تنوع ضخم' : 'Huge Catalog',
      description:
        language === 'ar'
          ? 'شبيه بـ Printful، مكتبة كبيرة من المنتجات (ملابس، إكسسوارات) مع أداة موك أب تفاعلية، ومناسب لو حابب تقارن أسعار موردين مختلفين.'
          : 'Vast collection of apparel & accessories with interactive 3D mockup tools and supplier comparisons.',
      url: 'https://printify.com',
      glowColor: 'rgba(34, 197, 94, 0.2)',
      accentGradient: 'from-emerald-400 to-teal-600',
    },
    {
      name: 'Canva (قسم Mockups)',
      category: language === 'ar' ? 'معاينة سريعة بضغطة زر' : 'Instant One-Click Mockups',
      badge: language === 'ar' ? 'سهل وسريع' : 'Fast & Easy',
      description:
        language === 'ar'
          ? 'لو بتصمم أصلاً على Canva، فيه قسم جاهز لعرض تصميمك على منتجات زي التيشرتات بضغطة زر واحدة.'
          : 'If you already design on Canva, use their built-in Smartmockups section to showcase artwork with a single click.',
      url: 'https://www.canva.com',
      glowColor: 'rgba(168, 85, 247, 0.2)',
      accentGradient: 'from-purple-400 to-indigo-600',
    },
    {
      name: 'Smartmockups',
      category: language === 'ar' ? 'إضاءات وزوايا احترافية' : 'Studio Lighting & Angles',
      badge: language === 'ar' ? 'جودة فوتوسيشن' : 'Studio Quality',
      description:
        language === 'ar'
          ? 'مكتبة ضخمة جدًا من موك أبات الملابس بزوايا وإضاءات وخلفيات مختلفة، مناسب لو عايز نتيجة تشبه فوتوسيشن احترافي.'
          : 'Massive library of apparel mockups with multiple angles, professional studio lighting, and background settings.',
      url: 'https://smartmockups.com',
      glowColor: 'rgba(245, 158, 11, 0.2)',
      accentGradient: 'from-amber-400 to-orange-600',
    },
    {
      name: 'Kittl',
      category: language === 'ar' ? 'تصميم جرافيكي ومعاينة منتجات' : 'Graphic Design & Mockup Studio',
      badge: language === 'ar' ? 'أداة متكاملة' : 'All-in-One Studio',
      description:
        language === 'ar'
          ? 'أقرب لأداة تصميم جرافيكي متكاملة، لكن فيها ميزة موك أب كويسة لعرض تصميمك على منتجات بعد ما تخلص تصميمه.'
          : 'Advanced graphic creation software with integrated mockup previewing directly on finished apparel.',
      url: 'https://www.kittl.com',
      glowColor: 'rgba(20, 184, 166, 0.2)',
      accentGradient: 'from-teal-400 to-cyan-600',
    },
  ];

  return (
    <section id="visualizer" className="py-24 md:py-36 bg-zinc-950 relative overflow-hidden">
      {/* Background Ambience & Soft Neon Blobs */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Title Section */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md shadow-md"
          >
            <FiCompass className="animate-spin-slow text-base" />
            {language === 'ar' ? 'غرفة المعاينة الخارجية' : 'External Preview Showroom'}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-6"
          >
            {language === 'ar' ? (
              <>
                عاين تصميمك بشكل واقعي على{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-purple-400 to-pink-500 font-extrabold">
                  أشهر المنصات العالمية
                </span>
              </>
            ) : (
              <>
                Preview Your Apparel on{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-purple-400 to-pink-500 font-extrabold">
                  Top Global Mockup Tools
                </span>
              </>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-base md:text-xl leading-relaxed font-light px-2"
          >
            {language === 'ar'
              ? 'عشان تشوف شكل تصميمك على التيشيرت أو الهودي بشكل واقعي ومظبوط وفوتوسيشن قبل الطباعة، بنرشحلك أفضل المواقع والأدوات العالمية المتخصصة بالأسفل:'
              : 'To visualize your artwork realistically on T-shirts, hoodies, and apparel before printing, explore our recommended top global mockup tools:'}
          </motion.p>
        </div>

        {/* 6 Mockup Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="h-full"
            >
              <Tilt3DCard glowColor={tool.glowColor} className="h-full">
                <div className="relative h-full bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/80 rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 group hover:border-zinc-700 hover:shadow-2xl">
                  {/* Top Bar: Icon Badge & Category */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.accentGradient} p-0.5 shadow-lg flex items-center justify-center`}
                        >
                          <div className="w-full h-full bg-zinc-950 rounded-[14px] flex items-center justify-center text-white">
                            <FiGlobe className="text-xl" />
                          </div>
                        </div>
                        <div>
                          <span className="text-[11px] font-semibold text-zinc-400 block tracking-wider">
                            {tool.category}
                          </span>
                        </div>
                      </div>

                      <span className="px-3 py-1 text-[10px] font-extrabold tracking-wider rounded-full bg-zinc-800/80 border border-zinc-700 text-sky-400">
                        {tool.badge}
                      </span>
                    </div>

                    {/* Tool Name */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-sky-300 transition-colors flex items-center gap-2">
                      {tool.name}
                    </h3>

                    {/* Tool Description */}
                    <p className="text-zinc-300 text-sm md:text-base leading-relaxed font-light mb-8">
                      {tool.description}
                    </p>
                  </div>

                  {/* External Link Action Button */}
                  <div className="pt-5 border-t border-zinc-800/60">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn w-full flex items-center justify-center gap-2 py-3.5 px-5 bg-zinc-800/80 hover:bg-gradient-to-r hover:from-sky-500 hover:to-blue-600 text-white text-sm font-bold rounded-2xl transition-all duration-300 border border-zinc-700/70 hover:border-transparent shadow-md hover:shadow-sky-500/25 active:scale-[0.98]"
                    >
                      <span>{language === 'ar' ? 'انتقل إلى الموقع' : 'Visit Website'}</span>
                      <FiArrowUpRight className={`text-lg transition-transform duration-300 ${dir === 'rtl' ? 'group-hover/btn:-translate-x-1 group-hover/btn:-translate-y-1' : 'group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1'}`} />
                    </a>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        {/* Bottom Recommendation Tip Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 max-w-3xl mx-auto p-6 rounded-3xl bg-gradient-to-r from-sky-500/10 via-purple-500/10 to-pink-500/10 border border-sky-500/20 backdrop-blur-xl text-center shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center justify-center gap-2 text-sky-400 font-bold mb-2">
            <FaStar className="text-amber-400" />
            <span>
              {language === 'ar'
                ? 'نصيحة مطبعة علام لاختيار الأداة المناسبة'
                : 'Allam Printing Recommendation Tip'}
            </span>
          </div>
          <p className="text-zinc-300 text-sm md:text-base font-light leading-relaxed">
            {language === 'ar'
              ? 'إذا كنت تريد معاينة سريعة وبدون تعقيد اختر Printful أو Canva، أما إذا كنت تبحث عن صور واقعية لعروض المبيعات والإعلانات على أشخاص حقيقيين فإن Placeit و Smartmockups يقدمان أفضل النتائج.'
              : 'For quick & simple preview, use Printful or Canva. For realistic model photoshoots for advertising & sales, Placeit and Smartmockups deliver the best results.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default DesignVisualizer;