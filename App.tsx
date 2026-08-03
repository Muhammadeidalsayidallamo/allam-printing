import React, { useState, useEffect, createContext, useCallback, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { translations } from './data/translations';
import type { Language, Page, Translations, BlogPost, GalleryImage } from './types';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Services from './components/Services';
import FloatingWhatsapp from './components/FloatingWhatsapp';
import ScrollToTop from './components/ScrollToTop';
import FloatingSpiritualButtons from './components/FloatingSpiritualButtons';
import Loader from './components/Loader';
import ScrollProgress from './components/ScrollProgress';
import SmartAssistant from './components/SmartAssistant';
import Background3DCanvas from './components/Background3DCanvas';

// Lazy-loaded main page sections
const PrintRecommender = lazy(() => import('./components/PrintRecommender'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const OurProcess = lazy(() => import('./components/OurProcess'));
const DesignVisualizer = lazy(() => import('./components/DesignVisualizer'));
const Gallery = lazy(() => import('./components/Gallery'));
const Quotes = lazy(() => import('./components/Quotes'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const BlogPreview = lazy(() => import('./components/BlogPreview'));
const Partners = lazy(() => import('./components/Partners'));
const QuoteForm = lazy(() => import('./components/QuoteForm'));
const FAQ = lazy(() => import('./components/FAQ'));
const ZakatCalculator = lazy(() => import('./components/ZakatCalculator'));
const SalaryCalculator = lazy(() => import('./components/SalaryCalculator'));
const About = lazy(() => import('./components/About'));
const Contact = lazy(() => import('./components/Contact'));

// Lazy-loaded modals and popups
const GalleryModal = lazy(() => import('./components/GalleryModal'));
const BlogModal = lazy(() => import('./components/BlogModal'));
const ExitIntentPopup = lazy(() => import('./components/ExitIntentPopup'));
const PriceAuthModal = lazy(() => import('./components/PriceAuthModal'));

export const AzkarModalContext = createContext<{ openAzkar: () => void } | null>(null);

const LazySection: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <Suspense fallback={
        <div className="min-h-[50vh] w-full flex items-center justify-center opacity-50 bg-zinc-950">
            <div className="w-8 h-8 border-2 border-dashed rounded-full animate-spin border-sky-500"></div>
        </div>
    }>
        {children}
    </Suspense>
);

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations[Language];
  dir: 'ltr' | 'rtl';
}

export const LanguageContext = createContext<LanguageContextType>(null!);

const HomePage: React.FC<{
    onNavigate: (page: Page, data?: any) => void;
    onImageClick: (image: GalleryImage) => void;
    isPriceAuthenticated: boolean;
    priceAuthTimer: number;
    onUnlockPrices: () => void;
}> = ({ onNavigate, onImageClick, isPriceAuthenticated, priceAuthTimer, onUnlockPrices }) => (
    <>
        <Hero />
        <Services />
        <LazySection><PrintRecommender isPriceAuthenticated={isPriceAuthenticated} priceAuthTimer={priceAuthTimer} onUnlockPrices={onUnlockPrices} /></LazySection>
        <LazySection><WhyChooseUs /></LazySection>
        <LazySection><OurProcess /></LazySection>
        <LazySection><DesignVisualizer /></LazySection>
        <LazySection><Gallery onImageClick={onImageClick} /></LazySection>
        <LazySection><Quotes /></LazySection>
        <LazySection><Testimonials /></LazySection>
        <LazySection><BlogPreview onNavigate={onNavigate} /></LazySection>
        <LazySection><Partners /></LazySection>
        <div id="quote" className="w-full">
            <LazySection><QuoteForm /></LazySection>
        </div>
        <LazySection><FAQ /></LazySection>
        <LazySection><ZakatCalculator /></LazySection>
        <LazySection><SalaryCalculator /></LazySection>
        <LazySection><About /></LazySection>
        <LazySection><Contact /></LazySection>
    </>
);

const BlogPage = lazy(() => import('./components/BlogPage'));
const ArticlePage = lazy(() => import('./components/ArticlePage'));
const Azkar = lazy(() => import('./components/Azkar'));
const FutureServices = lazy(() => import('./components/FutureServices'));

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('ar');
  const [dir, setDir] = useState<'ltr' | 'rtl'>('rtl');
  const [page, setPage] = useState<Page>('home');
  const [pageData, setPageData] = useState<any>(null);

  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [isAzkarOpen, setIsAzkarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [isPriceAuthenticated, setIsPriceAuthenticated] = useState(false);
  const [priceAuthTimer, setPriceAuthTimer] = useState(0); 
  const [showPriceAuthModal, setShowPriceAuthModal] = useState(false);
  
  useEffect(() => {
    setPage('home');
    setPageData(null);
    setIsLoading(true);

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    if (window.location.hash || window.location.search) {
      window.history.replaceState(null, '', window.location.pathname);
    }

    window.scrollTo(0, 0);

    const handleLoad = () => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1500);
    };

    if (document.readyState === 'complete') {
        handleLoad();
    } else {
        window.addEventListener('load', handleLoad);
        setTimeout(handleLoad, 4000); 
    }

    return () => window.removeEventListener('load', handleLoad);
  }, []); 
  
  useEffect(() => {
    let timerId: ReturnType<typeof setInterval> | undefined;
    if (isPriceAuthenticated && priceAuthTimer > 0) {
      timerId = setInterval(() => {
        setPriceAuthTimer(prev => prev - 1);
      }, 1000);
    } else if (priceAuthTimer <= 0 && isPriceAuthenticated) {
      setIsPriceAuthenticated(false);
    }
    return () => clearInterval(timerId);
  }, [isPriceAuthenticated, priceAuthTimer]);

  const handleSetLanguage = useCallback((lang: Language) => {
    setLanguage(lang);
    const newDir = lang === 'ar' ? 'rtl' : 'ltr';
    setDir(newDir);
    document.documentElement.lang = lang;
    document.documentElement.dir = newDir;
    localStorage.setItem('language', lang);
  }, []);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language | null;
    handleSetLanguage(savedLanguage || 'ar');
  }, [handleSetLanguage]);
  
  // Safely wrap translations with a proxy fallback to 'ar' or 'en'
  const safeTranslations = new Proxy(translations[language] || {}, {
    get(target, prop) {
      if (prop in target) {
        return target[prop as keyof typeof target];
      }
      const arTranslation = translations['ar'];
      if (arTranslation && prop in arTranslation) {
        return arTranslation[prop as keyof typeof arTranslation];
      }
      const enTranslation = translations['en'];
      if (enTranslation && prop in enTranslation) {
        return enTranslation[prop as keyof typeof enTranslation];
      }
      return '';
    }
  }) as Translations[Language];

  useEffect(() => {
    const t = safeTranslations;
    let title = `${t.appName} – ${t.heroTitle}`;
  
    switch (page) {
      case 'blog':
        title = `${t.blogPageTitle} | ${t.appName}`;
        break;
      case 'article':
        if (pageData && pageData.title) {
          title = `${pageData.title[language]} | ${t.appName}`;
        }
        break;
      case 'future-services':
        title = `${t.navFutureServices} | ${t.appName}`;
        break;
      default:
        break;
    }
    document.title = title;
  }, [page, pageData, language]);

  useEffect(() => {
    const INTERVAL_TIME = 240000; 

    const popupInterval = setInterval(() => {
        if (!isLoading && !isAzkarOpen && !selectedImage && !selectedPost && !showPriceAuthModal && !showExitPopup) {
            setShowExitPopup(true);
        }
    }, INTERVAL_TIME);

    return () => clearInterval(popupInterval);
  }, [isLoading, isAzkarOpen, selectedImage, selectedPost, showPriceAuthModal, showExitPopup]);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
        if (e.clientY <= 0) {
             if (!isLoading && !isAzkarOpen && !selectedImage && !selectedPost && !showPriceAuthModal && !showExitPopup) {
                setShowExitPopup(true);
            }
        }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [isLoading, isAzkarOpen, selectedImage, selectedPost, showPriceAuthModal, showExitPopup]);

  const handleNavigate = useCallback((newPage: Page, data: any = null) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setPage(newPage);
    setPageData(data);
  }, []);
  
  const openAzkar = useCallback(() => setIsAzkarOpen(true), []);

  const handlePriceAuthSuccess = () => {
      setIsPriceAuthenticated(true);
      setPriceAuthTimer(60); 
      setShowPriceAuthModal(false);
  };

  const renderPage = () => {
    switch(page) {
        case 'home':
            return <HomePage 
              onNavigate={handleNavigate} 
              onImageClick={setSelectedImage} 
              isPriceAuthenticated={isPriceAuthenticated}
              priceAuthTimer={priceAuthTimer}
              onUnlockPrices={() => setShowPriceAuthModal(true)}
            />;
        case 'blog':
            return <Suspense fallback={<div className="min-h-screen pt-32 text-center text-white flex items-center justify-center">Loading...</div>}><BlogPage onNavigate={handleNavigate} /></Suspense>;
        case 'article':
            return <Suspense fallback={<div className="min-h-screen pt-32 text-center text-white flex items-center justify-center">Loading...</div>}><ArticlePage post={pageData} onNavigate={handleNavigate} /></Suspense>;
        case 'future-services':
            return <Suspense fallback={<div className="min-h-screen pt-32 text-center text-white flex items-center justify-center">Loading...</div>}><FutureServices /></Suspense>;
        default:
            return <HomePage 
              onNavigate={handleNavigate} 
              onImageClick={setSelectedImage}
              isPriceAuthenticated={isPriceAuthenticated}
              priceAuthTimer={priceAuthTimer}
              onUnlockPrices={() => setShowPriceAuthModal(true)}
            />;
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t: safeTranslations, dir }}>
      <AzkarModalContext.Provider value={{ openAzkar }}>
          <AnimatePresence>
              {isLoading && <Loader />}
          </AnimatePresence>
          
          <div className="bg-grain"></div>

          <div className={`bg-zinc-950 text-zinc-300 transition-colors duration-300 transition-opacity ${isLoading ? 'h-screen overflow-hidden opacity-0' : 'min-h-screen opacity-100 overflow-x-hidden'}`}>
              {/* 3D Fixed Ambient Canvas */}
              <Background3DCanvas />

              {/* Global ambient blobs for visual depth - fixed in background */}
              <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
                  <div className="absolute -top-1/4 -right-1/4 w-[60vw] h-[60vw] max-w-3xl max-h-3xl bg-sky-500/[0.04] rounded-full blur-[120px] animate-[drift1_30s_ease-in-out_infinite]" />
                  <div className="absolute top-1/2 -left-1/4 w-[50vw] h-[50vw] max-w-2xl max-h-2xl bg-blue-600/[0.04] rounded-full blur-[100px] animate-[drift2_25s_ease-in-out_infinite]" />
                  <div className="absolute -bottom-1/4 right-1/3 w-[40vw] h-[40vw] max-w-xl max-h-xl bg-violet-600/[0.03] rounded-full blur-[90px] animate-[drift3_35s_ease-in-out_infinite]" />
              </div>
              <ScrollProgress />
              <Header onNavigate={handleNavigate} currentPage={page} />
              <main className="min-h-screen relative z-10">
                  <AnimatePresence mode="wait">
                      <motion.div
                          key={page}
                          initial="initial"
                          animate="in"
                          exit="out"
                          variants={pageVariants}
                          transition={{ duration: 0.4 }}
                      >
                          {renderPage()}
                      </motion.div>
                  </AnimatePresence>
              </main>
              <Footer onNavigate={handleNavigate} />
              <FloatingWhatsapp />
              <ScrollToTop />
              <FloatingSpiritualButtons />
              <SmartAssistant />
              
              <Suspense fallback={null}>
                  <AnimatePresence>
                      {isAzkarOpen && <Azkar onClose={() => setIsAzkarOpen(false)} />}
                  </AnimatePresence>
                  <AnimatePresence>
                      {selectedImage && (
                          <GalleryModal 
                              selectedImage={selectedImage}
                              onClose={() => setSelectedImage(null)}
                              onNavigate={setSelectedImage}
                          />
                      )}
                  </AnimatePresence>
                  <AnimatePresence>
                      {selectedPost && (
                          <BlogModal
                              post={selectedPost}
                              onClose={() => setSelectedPost(null)}
                          />
                      )}
                  </AnimatePresence>
                  <AnimatePresence>
                      {showExitPopup && <ExitIntentPopup onClose={() => setShowExitPopup(false)} />}
                  </AnimatePresence>
                  <AnimatePresence>
                      {showPriceAuthModal && (
                          <PriceAuthModal
                              onClose={() => setShowPriceAuthModal(false)}
                              onSuccess={handlePriceAuthSuccess}
                          />
                      )}
                  </AnimatePresence>
              </Suspense>
          </div>
      </AzkarModalContext.Provider>
    </LanguageContext.Provider>
  );
};

export default App;