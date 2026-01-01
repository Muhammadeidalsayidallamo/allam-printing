
import React, { useState, useMemo, useContext, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiTrendingUp, FiCheckCircle, FiXCircle, FiInfo, FiRefreshCw, FiDollarSign, FiActivity } from 'react-icons/fi';
import { FaFileInvoiceDollar, FaHandHoldingHeart, FaStarOfLife, FaSeedling, FaChartLine, FaGem, FaCoins, FaBalanceScale, FaQuran } from 'react-icons/fa';
import StaggeredText from './StaggeredText';

type CalculatorMode = 'zakat' | 'sadaqa';

const SegmentedControl = ({ options, selected, onChange, name }: any) => (
    <div className="flex bg-zinc-950/80 p-1.5 rounded-2xl border border-zinc-800 w-full max-w-md mx-auto shadow-inner mb-8 relative z-10">
        {options.map(({ value, labelKey, icon }: any) => {
            const isActive = selected === value;
            return (
                <label key={value} className={`relative flex-1 text-center cursor-pointer px-4 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${isActive ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'}`}>
                    <input type="radio" name={name} value={value} checked={isActive} onChange={onChange} className="sr-only" />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        {icon} {labelKey}
                    </span>
                    {isActive && (
                        <motion.div
                            layoutId="activeSegment"
                            className={`absolute inset-0 rounded-xl shadow-lg ${value === 'zakat' ? 'bg-gradient-to-r from-amber-200 to-amber-400' : 'bg-gradient-to-r from-emerald-200 to-emerald-400'}`}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                    )}
                </label>
            );
        })}
    </div>
);

const AnimatedCounter = ({ value, prefix = '', suffix = '', precision = 2, isHasanat = false }) => {
    const spring = useSpring(value, { mass: 0.8, stiffness: 100, damping: 20 });
    const display = useTransform(spring, (current) => {
        const num = Number(current);
        if (isHasanat && num >= 1_000_000_000) return `${prefix}${(num / 1_000_000_000).toFixed(1)}B${suffix}`;
        if (isHasanat && num >= 1_000_000) return `${prefix}${(num / 1_000_000).toFixed(1)}M${suffix}`;
        if (isHasanat && num >= 1_000) return `${prefix}${(num / 1_000).toFixed(1)}K${suffix}`;
        
        return `${prefix}${new Intl.NumberFormat('en-US', { minimumFractionDigits: precision, maximumFractionDigits: precision }).format(num)}${suffix}`;
    });
  
    useEffect(() => { spring.set(value); }, [spring, value]);
    return <motion.span>{display}</motion.span>;
};

const ToggleSwitch = ({ label, checked, onChange, disabled = false }: any) => (
    <label className={`flex items-center justify-between text-xs text-zinc-400 w-full ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer group'}`}>
        <span className="group-hover:text-zinc-300 transition-colors font-medium">{label}</span>
        <div className={`relative w-9 h-5 rounded-full transition-colors duration-300 border ${checked ? 'bg-amber-500/20 border-amber-500' : 'bg-zinc-800 border-zinc-700'}`}>
          <motion.div
            layout
            className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full shadow-sm ${checked ? 'bg-amber-500' : 'bg-zinc-500'}`}
            transition={{ type: 'spring', stiffness: 700, damping: 30 }}
            animate={{ x: checked ? 16 : 0 }}
          />
        </div>
        <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" disabled={disabled} />
    </label>
);

const InputField = ({ label, value, onChange, icon: Icon, placeholder = "0" }: any) => (
    <div className="relative group">
        <label className="block text-[10px] sm:text-xs font-bold text-zinc-500 mb-1.5 uppercase tracking-wider group-focus-within:text-sky-500 transition-colors">{label}</label>
        <div className="relative flex items-center">
            <div className="absolute left-0 pl-4 text-zinc-500 group-focus-within:text-sky-500 transition-colors pointer-events-none">
                <Icon size={18} />
            </div>
            <input 
                type="number" 
                value={value} 
                onChange={onChange} 
                className="w-full bg-zinc-950/50 border border-zinc-800 text-white rounded-xl py-3.5 pl-11 pr-4 font-mono text-lg transition-all focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20 placeholder-zinc-700 outline-none hover:border-zinc-700" 
                placeholder={placeholder} 
            />
        </div>
    </div>
);

const ZakatCalculator: React.FC = () => {
    const { t, language } = useContext(LanguageContext);
    const [mode, setMode] = useState<CalculatorMode>('zakat');

    // Inputs
    const [cash, setCash] = useState<number | ''>('');
    const [goldGrams, setGoldGrams] = useState<number | ''>('');
    const [investments, setInvestments] = useState<number | ''>('');
    const [inventory, setInventory] = useState<number | ''>('');
    const [debts, setDebts] = useState<number | ''>('');
    const [sadaqaAmount, setSadaqaAmount] = useState<number | ''>('');
    
    // Gold Price
    const [liveGoldPrice, setLiveGoldPrice] = useState<number | ''>('');
    const [manualGoldPrice, setManualGoldPrice] = useState<number | ''>('');
    const [isUsingManualPrice, setIsUsingManualPrice] = useState(false);
    const [isLoadingGoldPrice, setIsLoadingGoldPrice] = useState(false);
    const [lastUpdated, setLastUpdated] = useState<string | null>(null);
    const [fetchError, setFetchError] = useState(false);

    const fetchGoldAndCurrencyRates = useCallback(async () => {
        setIsLoadingGoldPrice(true);
        setFetchError(false);
        try {
            const [goldResponse, currencyResponse] = await Promise.all([
                fetch('https://api.gold-api.com/price/XAU'),
                fetch('https://open.er-api.com/v6/latest/USD')
            ]);

            if (!goldResponse.ok || !currencyResponse.ok) throw new Error('Failed to fetch market data');
            
            const goldData = await goldResponse.json();
            const currencyData = await currencyResponse.json();

            const goldPriceUsdPerOunce = goldData.price;
            const usdToEgpRate = currencyData.rates.EGP;

            // 24K Price Calculation (Ounce to Gram)
            const goldPriceEgpPerGram24k = (goldPriceUsdPerOunce / 31.1035) * usdToEgpRate;
            setLiveGoldPrice(parseFloat(goldPriceEgpPerGram24k.toFixed(2)));
            setLastUpdated(new Date().toLocaleTimeString());

        } catch (error) {
            console.error("Error fetching live data:", error);
            setFetchError(true);
            setIsUsingManualPrice(true); // Force manual if API fails
        } finally {
            setIsLoadingGoldPrice(false);
        }
    }, []);

    useEffect(() => {
        fetchGoldAndCurrencyRates();
    }, [fetchGoldAndCurrencyRates]);

    const effectiveGoldPrice = useMemo(() => isUsingManualPrice ? Number(manualGoldPrice) : Number(liveGoldPrice), [isUsingManualPrice, manualGoldPrice, liveGoldPrice]);

    const { nisab, totalWealth, zakatAmount, isZakatDue } = useMemo(() => {
        const gp = effectiveGoldPrice || 0;
        const nisab = gp * 85; 
        const totalAssets = (Number(cash) || 0) + ((Number(goldGrams) || 0) * gp) + (Number(investments) || 0) + (Number(inventory) || 0);
        const totalWealth = totalAssets - (Number(debts) || 0);
        const isZakatDue = totalWealth >= nisab && totalWealth > 0;
        const zakatAmount = isZakatDue ? totalWealth * 0.025 : 0;
        return { nisab, totalWealth, zakatAmount, isZakatDue };
    }, [cash, goldGrams, investments, inventory, debts, effectiveGoldPrice]);
    
    const handleReset = () => {
        setCash(''); setGoldGrams(''); setInvestments(''); setInventory(''); setDebts(''); setSadaqaAmount('');
    };

    const handleManualPriceToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsUsingManualPrice(e.target.checked);
    };

    const zakatHasanat = zakatAmount * 700;
    const sadaqaHasanat = (Number(sadaqaAmount) || 0) * 700;
    
    const calculatorOptions = [
        { value: 'zakat', labelKey: t.zakatTab, icon: <FaBalanceScale /> },
        { value: 'sadaqa', labelKey: t.sadaqaTab, icon: <FaHandHoldingHeart /> },
    ];
    
    return (
        <section id="zakat" className="py-20 md:py-32 bg-zinc-950 relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute inset-0 pointer-events-none opacity-30">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-900/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-900/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-amber-500/80 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
                        <FaStarOfLife size={12} />
                        {t.zakatNav}
                    </div>
                    <StaggeredText text={t.zakatTitle} as="h2" className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight" />
                    <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light">{t.zakatSubtitle}</p>
                </div>
                
                {/* Mode Switcher */}
                <SegmentedControl options={calculatorOptions} selected={mode} onChange={(e: any) => setMode(e.target.value)} name="calculatorMode" />
                
                <AnimatePresence mode="wait">
                <motion.div
                    key={mode}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                >
                {mode === 'zakat' ? (
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-7xl mx-auto">
                        
                        {/* Zakat Inputs */}
                        <div className="lg:col-span-7 bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-zinc-800 via-amber-500/50 to-zinc-800 opacity-50"></div>
                            
                            <div className="flex items-center justify-between mb-10">
                                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                    <span className="p-2 bg-amber-500/10 rounded-lg text-amber-500"><FaCoins /></span>
                                    {t.zakatConfigTitle}
                                </h3>
                                <button onClick={handleReset} className="text-xs font-bold text-zinc-500 hover:text-white flex items-center gap-2 transition-colors px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700">
                                    <FiRefreshCw /> {t.azkarReset}
                                </button>
                            </div>

                            <div className="space-y-8">
                                <InputField label={t.zakatCashLabel} value={cash} onChange={(e: any) => setCash(e.target.value === '' ? '' : parseFloat(e.target.value))} icon={FiDollarSign} />
                                
                                <div className="p-6 bg-zinc-950/50 rounded-2xl border border-zinc-800 relative overflow-hidden">
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                                        <div className="flex items-center gap-2">
                                            <label className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-2">
                                                <FaGem /> {t.zakatGoldLabel}
                                            </label>
                                            <button onClick={fetchGoldAndCurrencyRates} disabled={isLoadingGoldPrice} className={`p-1.5 rounded-full bg-zinc-800 text-zinc-400 hover:text-white transition-all ${isLoadingGoldPrice ? 'animate-spin' : ''}`}>
                                                <FiRefreshCw size={12} />
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-3 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 w-full sm:w-auto justify-between sm:justify-start">
                                            <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{t.zakatGoldPriceLabel}</div>
                                            {isLoadingGoldPrice ? (
                                                <div className="h-4 w-16 bg-zinc-800 rounded animate-pulse"></div>
                                            ) : (
                                                <div className="flex flex-col items-end">
                                                    <div className={`flex items-center gap-1.5 ${fetchError ? 'text-red-400' : 'text-emerald-400'}`}>
                                                        <FiActivity size={12} />
                                                        <span className="font-mono font-bold text-sm">
                                                            {fetchError ? 'Error' : new Intl.NumberFormat().format(effectiveGoldPrice)} <span className="text-[10px] text-zinc-500">EGP</span>
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <InputField label="" value={goldGrams} onChange={(e: any) => setGoldGrams(e.target.value === '' ? '' : parseFloat(e.target.value))} placeholder="0.00" icon={FaGem} />
                                    <div className="mt-6 pt-4 border-t border-zinc-800/50 flex justify-end">
                                        <div className="w-full sm:w-auto">
                                            <ToggleSwitch label={t.zakatManualPriceToggle} checked={isUsingManualPrice} onChange={handleManualPriceToggle} disabled={isLoadingGoldPrice} />
                                        </div>
                                    </div>
                                    <AnimatePresence>
                                        {isUsingManualPrice && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-4 overflow-hidden">
                                                <input type="number" value={manualGoldPrice} onChange={e => setManualGoldPrice(e.target.value === '' ? '' : parseFloat(e.target.value))} className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl py-3 px-4 text-sm font-mono focus:border-amber-500 outline-none transition-all" placeholder="Enter custom price" />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-8">
                                    <InputField label={t.zakatInvestmentsLabel} value={investments} onChange={(e: any) => setInvestments(e.target.value === '' ? '' : parseFloat(e.target.value))} icon={FiTrendingUp} />
                                    <InputField label={t.zakatBusinessGoodsLabel} value={inventory} onChange={(e: any) => setInventory(e.target.value === '' ? '' : parseFloat(e.target.value))} icon={FaFileInvoiceDollar} />
                                </div>
                                <InputField label={t.zakatDebtsLabel} value={debts} onChange={(e: any) => setDebts(e.target.value === '' ? '' : parseFloat(e.target.value))} icon={FiXCircle} />
                            </div>
                        </div>

                        {/* Results Column */}
                        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
                            <motion.div layout className={`rounded-[2rem] p-1 shadow-2xl transition-all duration-500 ${isZakatDue ? 'bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-700' : 'bg-zinc-800'}`}>
                                <div className="bg-zinc-950 rounded-[1.9rem] p-6 md:p-8 h-full relative overflow-hidden flex flex-col justify-between min-h-[420px]">
                                    <div>
                                        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] mb-8 text-center">{t.zakatResultTitle}</h3>
                                        <div className="space-y-6">
                                            <div className="flex flex-col sm:flex-row justify-between items-center py-4 border-b border-zinc-900 gap-2 text-center sm:text-right group hover:bg-zinc-900/50 transition-colors rounded-xl px-2">
                                                <span className="text-zinc-400 text-sm font-medium">{t.zakatTotalWealthLabel}</span>
                                                <span className="font-mono font-bold text-white text-lg sm:text-xl tracking-tight"><AnimatedCounter value={totalWealth} precision={0} /> <small className="text-zinc-600 text-xs">{t.egpUnit}</small></span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8 text-center relative z-10">
                                        {isZakatDue ? (
                                            <>
                                                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex items-center gap-2 text-amber-400 font-bold mb-4 bg-amber-950/30 px-4 py-1.5 rounded-full text-xs uppercase tracking-wide border border-amber-500/20">
                                                    <FiCheckCircle /> {t.zakatDueLabel}
                                                </motion.div>
                                                <div className="mb-6">
                                                    <span className="block text-sm text-zinc-500 mb-2 font-medium">{t.zakatAmountPayableLabel}</span>
                                                    <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400 tracking-tight leading-none break-words">
                                                        <AnimatedCounter value={zakatAmount} precision={2} />
                                                        <span className="text-xl sm:text-2xl text-zinc-600 ml-2 font-normal">{t.egpUnit}</span>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="py-8">
                                                <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 text-zinc-600 border border-zinc-800">
                                                    <FiInfo size={32} />
                                                </div>
                                                <h4 className="text-xl font-bold text-white mb-2">{t.zakatNotDueLabel}</h4>
                                                <p className="text-zinc-500 text-sm max-w-xs mx-auto leading-relaxed">{t.zakatNotDueReason}</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-[10px] text-zinc-600 text-center font-bold uppercase tracking-widest mt-8 py-4 border-t border-zinc-800/50">Designed & Developed by Mohamed Allam v3.0</div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                ) : ( 
                    <div className="max-w-3xl mx-auto">
                        <div className="bg-zinc-900/40 backdrop-blur-xl border border-zinc-800 rounded-[2.5rem] p-10 md:p-16 text-center shadow-2xl relative overflow-hidden group">
                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold text-white mb-10 leading-tight">{t.sadaqaPrompt}</h3>
                                <div className="max-w-sm mx-auto mb-12 relative">
                                    <InputField label={t.sadaqaAmountLabel} value={sadaqaAmount} onChange={(e: any) => setSadaqaAmount(e.target.value === '' ? '' : parseFloat(e.target.value))} icon={FaHandHoldingHeart} placeholder="100"/>
                                </div>
                                <AnimatePresence>
                                    {Number(sadaqaAmount) > 0 && (
                                        <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-8 inline-block min-w-[300px] shadow-2xl shadow-emerald-900/20">
                                            <div className="text-xs font-bold text-emerald-400 uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2"><FaStarOfLife className="animate-pulse" /> {t.sadaqaHasanatEarnedLabel}</div>
                                            <div className="text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-2"><AnimatedCounter value={sadaqaHasanat} precision={0} isHasanat={true} /></div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                            <div className="text-[10px] text-zinc-600 text-center font-bold uppercase tracking-widest mt-16 py-4 border-t border-zinc-800/50">Designed & Developed by Mohamed Allam v3.0</div>
                        </div>
                    </div>
                )}
                </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default ZakatCalculator;
