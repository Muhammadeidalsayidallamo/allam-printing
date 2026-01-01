
import React, { useState, useMemo, useContext, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiLayers, FiPrinter, FiAlertTriangle, FiTag, FiDollarSign, FiPercent, FiMessageSquare, FiLock, FiClock, FiHash, FiGrid, FiDroplet, FiCheckCircle } from 'react-icons/fi';
import StaggeredText from './StaggeredText';

// Types
type RecommendationType = 'dtf' | 'screen' | 'both' | 'none';
type DesignSizeType = 'small' | 'medium' | 'large';
type InkType = 'waterBased' | 'plastisol';
type FabricType = 'cotton' | 'polyester' | 'blend';
type AntiMigrationOption = 'none' | 'shopProvided' | 'clientProvided';

interface Recommendation {
    type: RecommendationType;
    titleKey: string;
    reasonKey: string;
    icon: React.ReactNode;
}

const pricingTiers = {
    waterBased: {
        small: { base: 4.5, color: 2.25 },
        medium: { base: 6.5, color: 2.75 },
        large: { base: 8.25, color: 3.25 },
    },
    plastisol: {
        small: { base: 5.5, color: 3.25 },
        medium: { base: 7.5, color: 3.75 },
        large: { base: 9.25, color: 4.25 },
    }
};

// --- Components ---
const SegmentedControl = ({ label, name, options, selected, onChange, icon: Icon }: any) => (
    <div className="space-y-3">
        <label className="text-sm font-medium text-zinc-400 flex items-center gap-2">
            {Icon && <Icon className="text-sky-500" size={16} />}
            {label}
        </label>
        <div className="relative flex p-1 bg-zinc-950/50 rounded-xl border border-zinc-800">
            {options.map(({ value, labelKey }: { value: string, labelKey: string }) => {
                const isActive = selected === value;
                return (
                    <label key={value} className={`relative flex-1 text-center cursor-pointer z-10 block`}>
                        <input type="radio" name={name} value={value} checked={isActive} onChange={onChange} className="sr-only" />
                        <div className={`py-2.5 text-sm font-semibold transition-colors duration-200 rounded-lg ${isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>
                            {labelKey}
                        </div>
                        {isActive && (
                            <motion.div
                                layoutId={`segment-${name}`}
                                className="absolute inset-0 bg-zinc-800 rounded-lg shadow-sm border border-zinc-700/50 -z-10"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                    </label>
                )
            })}
        </div>
    </div>
);

const InputField = ({ label, id, value, onChange, placeholder, icon: Icon, min }: any) => (
    <div className="space-y-2">
        <label htmlFor={id} className="text-sm font-medium text-zinc-400">{label}</label>
        <div className="relative group">
            <div className="absolute inset-y-0 left-0 rtl:left-auto rtl:right-0 pl-3 rtl:pr-3 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-sky-500 transition-colors">
                <Icon size={18} />
            </div>
            <input
                type="number"
                id={id}
                className="w-full bg-zinc-950/50 border border-zinc-800 text-white rounded-xl py-3 pl-10 rtl:pl-4 rtl:pr-10 pr-4 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-semibold placeholder-zinc-700 hover:border-zinc-700"
                value={value}
                onChange={onChange}
                min={min}
                placeholder={placeholder}
            />
        </div>
    </div>
);

const ToggleSwitch = ({ label, checked, onChange }: any) => (
    <label className="flex items-center justify-between cursor-pointer group p-3 rounded-xl hover:bg-zinc-900/50 transition-colors border border-transparent hover:border-zinc-800">
        <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{label}</span>
        <div className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${checked ? 'bg-sky-500' : 'bg-zinc-700'}`}>
            <motion.div
                layout
                className="absolute top-1 left-1 rtl:left-auto rtl:right-1 w-4 h-4 bg-white rounded-full shadow-md"
                transition={{ type: 'spring', stiffness: 700, damping: 30 }}
                animate={{ x: checked ? 20 : 0 }}
                style={{ originX: 0.5 }}
            />
        </div>
        <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
    </label>
);

const AnimatedCounter = ({ value, prefix = '', suffix = '', precision = 2 }) => {
    const spring = useSpring(value, { mass: 0.8, stiffness: 100, damping: 20 });
    const display = useTransform(spring, (current) => {
        const formatter = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: precision,
            maximumFractionDigits: precision,
        });
        return `${prefix}${formatter.format(Number(current))}${suffix}`;
    });

    useEffect(() => {
        spring.set(value);
    }, [spring, value]);

    return <motion.span>{display}</motion.span>;
};

interface PrintRecommenderProps {
    isPriceAuthenticated: boolean;
    onUnlockPrices: () => void;
    priceAuthTimer: number;
}

const PrintRecommender: React.FC<PrintRecommenderProps> = ({ isPriceAuthenticated, onUnlockPrices, priceAuthTimer }) => {
    const { t, language, dir } = useContext(LanguageContext);
    const [quantity, setQuantity] = useState<number | ''>(100);
    const [colors, setColors] = useState<number | ''>(3);
    const [designSize, setDesignSize] = useState<DesignSizeType>('medium');
    const [inkType, setInkType] = useState<InkType>('waterBased');
    const [isComplexDesign, setIsComplexDesign] = useState(false);
    const [fabricType, setFabricType] = useState<FabricType>('cotton');
    const [antiMigrationOption, setAntiMigrationOption] = useState<AntiMigrationOption>('none');
    const [antiMigrationShopPrice, setAntiMigrationShopPrice] = useState<number | ''>(4);
    const [isWinterFabric, setIsWinterFabric] = useState(false);

    useEffect(() => {
        if (fabricType === 'cotton') {
            setAntiMigrationOption('none');
        }
    }, [fabricType]);

    const recommendation: Recommendation = useMemo(() => {
        const qty = Number(quantity);
        const clrs = Number(colors);

        if (!qty || !clrs || qty <= 0 || clrs <= 0) {
            return { type: 'none', titleKey: '', reasonKey: '', icon: null };
        }

        // Logic Re-Calibration: Commercial Efficiency Focus

        // 1. Threshold for Screen Printing Start (Min 24 pieces - 2 Dozen - for efficiency)
        if (qty < 24) {
            // Very small runs -> DTF is the only logical choice due to setup costs
            return {
                type: 'dtf',
                titleKey: 'recDTF',
                reasonKey: 'recReasonDTFSmallQty',
                icon: <FiPrinter size={32} />
            };
        }

        // 2. Medium Scale (24 - 150 pieces)
        if (qty >= 24 && qty < 150) {
            // We Prefer Screen Printing!
            // If colors are reasonable (<= 4) -> Definitely Screen
            if (clrs <= 4 && !isComplexDesign) {
                return {
                    type: 'screen',
                    titleKey: 'recScreenPrint',
                    reasonKey: 'recReasonScreenPrintLargeQty',
                    icon: <FiLayers size={32} />
                };
            }
            // If colors are moderate (5-7) -> Offer Both (Screen is premium, DTF is easier)
            if (clrs <= 7) {
                return {
                    type: 'both',
                    titleKey: 'recBoth',
                    reasonKey: 'recReasonBothMediumQty',
                    icon: <div className="flex gap-2"><FiLayers size={24} /><FiPrinter size={24} /></div>
                };
            }
            // High colors (8+) -> DTF might be better for cost, but Screen is still an option
            return {
                type: 'both',   // Changed from 'dtf' to 'both' to give Screen a chance
                titleKey: 'recBoth',
                reasonKey: 'recReasonDTFLotsOfColors',
                icon: <div className="flex gap-2"><FiLayers size={24} /><FiPrinter size={24} /></div>
            };
        }

        // 3. High Volume (> 150 pieces)
        if (qty >= 150) {
            // Screen printing is the absolute king here.
            // Even if colors are high, simulated process screen printing is better than DTF for breathable feel.
            if (clrs <= 8) {
                return {
                    type: 'screen',
                    titleKey: 'recScreenPrint',
                    reasonKey: 'recReasonScreenPrintLargeQty',
                    icon: <FiLayers size={32} />
                };
            }
            // Extremely high colors (9+) on bulk? Still offer Screen as primary if possible.
            // But 'both' is fair.
            return {
                type: 'both',
                titleKey: 'recBoth',
                reasonKey: 'recReasonDTFLotsOfColors',
                icon: <div className="flex gap-2"><FiLayers size={24} /><FiPrinter size={24} /></div>
            };
        }

        return { type: 'none', titleKey: '', reasonKey: '', icon: null };
    }, [quantity, colors, isComplexDesign]);

    const calculatedPrice = useMemo(() => {
        const qty = Number(quantity);
        const clrs = Number(colors);
        if (!qty || !clrs || qty <= 0 || clrs <= 0) {
            return { piece: 0, total: 0, discount: 0, discountAmount: 0 };
        }

        const tier = pricingTiers[inkType][designSize];
        let pricePerPieceBeforeDiscount = tier.base + (clrs * tier.color);

        if (isComplexDesign) {
            pricePerPieceBeforeDiscount += (clrs * 0.75);
        }

        if (isWinterFabric) {
            pricePerPieceBeforeDiscount += 0.75;
        }

        if (fabricType === 'polyester' || fabricType === 'blend') {
            if (antiMigrationOption === 'shopProvided') {
                pricePerPieceBeforeDiscount += (Number(antiMigrationShopPrice) || 0);
            } else if (antiMigrationOption === 'clientProvided') {
                pricePerPieceBeforeDiscount += 1.5;
            }
        }

        let discount = 0;
        if (qty >= 2000) {
            discount = 7;
        } else if (qty >= 500) {
            discount = 6;
        } else if (qty >= 220) {
            discount = 5;
        }

        const totalBeforeDiscount = pricePerPieceBeforeDiscount * qty;
        const discountAmount = totalBeforeDiscount * (discount / 100);
        const totalPrice = totalBeforeDiscount - discountAmount;
        const finalPricePerPiece = qty > 0 ? totalPrice / qty : 0;

        return { piece: finalPricePerPiece, total: totalPrice, discount, discountAmount };

    }, [quantity, colors, designSize, inkType, isComplexDesign, fabricType, antiMigrationOption, isWinterFabric, antiMigrationShopPrice]);

    const sizeOptions = [
        { value: 'small', labelKey: t.pricingSizeSmall },
        { value: 'medium', labelKey: t.pricingSizeMedium },
        { value: 'large', labelKey: t.pricingSizeLarge },
    ];

    const inkOptions = [
        { value: 'waterBased', labelKey: t.pricingWaterBasedTitle },
        { value: 'plastisol', labelKey: t.pricingPlastisolTitle },
    ];

    const fabricOptions = [
        { value: 'cotton', labelKey: t.fabricCotton },
        { value: 'polyester', labelKey: t.fabricPolyester },
        { value: 'blend', labelKey: t.fabricBlend },
    ];

    const antiMigrationOptions = [
        { value: 'shopProvided', labelKey: t.antiMigrationShop },
        { value: 'clientProvided', labelKey: t.antiMigrationClient },
    ];

    return (
        <section id="pricing" className="py-24 relative overflow-hidden bg-zinc-950">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] -right-[10%] w-[40%] h-[40%] bg-sky-900/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <StaggeredText text={t.recommenderTitle} as="h2" className="text-4xl md:text-5xl font-extrabold text-white tracking-tight" />
                    <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">{t.recommenderSubtitle}</p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-start max-w-7xl mx-auto">
                    {/* INPUTS PANEL */}
                    <motion.div
                        className="lg:col-span-7 bg-zinc-900/50 backdrop-blur-md rounded-3xl border border-zinc-800/50 p-6 md:p-8 shadow-xl"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-sky-500/10 text-sky-500 text-sm">1</span>
                            {t.calculatorInputTitle}
                        </h3>

                        <div className="space-y-8">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <InputField
                                    id="quantity"
                                    label={t.recommenderQuantityLabel}
                                    value={quantity}
                                    onChange={(e: any) => setQuantity(e.target.value === '' ? '' : parseInt(e.target.value))}
                                    min="1"
                                    placeholder="100"
                                    icon={FiHash}
                                />
                                <InputField
                                    id="colors"
                                    label={t.recommenderColorsLabel}
                                    value={colors}
                                    onChange={(e: any) => setColors(e.target.value === '' ? '' : parseInt(e.target.value))}
                                    min="1"
                                    placeholder="3"
                                    icon={FiDroplet}
                                />
                            </div>

                            <div className="h-px bg-zinc-800/50 w-full"></div>

                            <SegmentedControl label={t.calculatorFabricType} name="fabricType" options={fabricOptions} selected={fabricType} onChange={(e: any) => setFabricType(e.target.value)} icon={FiTag} />

                            <AnimatePresence>
                                {(fabricType === 'polyester' || fabricType === 'blend') && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                        animate={{ opacity: 1, height: 'auto', marginTop: '24px' }}
                                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden bg-zinc-900/50 rounded-xl p-4 border border-zinc-800"
                                    >
                                        <SegmentedControl label={t.calculatorAntiMigration} name="antiMigration" options={antiMigrationOptions} selected={antiMigrationOption} onChange={(e: any) => setAntiMigrationOption(e.target.value)} />

                                        {antiMigrationOption === 'shopProvided' && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="mt-4 flex items-center gap-3"
                                            >
                                                <label className="text-sm text-sky-400 font-semibold whitespace-nowrap">
                                                    {t.antiMigrationCostLabel}
                                                </label>
                                                <div className="relative w-24">
                                                    <input
                                                        type="number"
                                                        value={antiMigrationShopPrice}
                                                        onChange={(e) => setAntiMigrationShopPrice(e.target.value === '' ? '' : parseFloat(e.target.value))}
                                                        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5 text-white text-center text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none"
                                                    />
                                                </div>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="h-px bg-zinc-800/50 w-full"></div>

                            <SegmentedControl label={t.calculatorDesignSize} name="designSize" options={sizeOptions} selected={designSize} onChange={(e: any) => setDesignSize(e.target.value)} icon={FiGrid} />
                            <SegmentedControl label={t.calculatorInkType} name="inkType" options={inkOptions} selected={inkType} onChange={(e: any) => setInkType(e.target.value)} icon={FiDroplet} />

                            <div className="pt-4 space-y-2">
                                <ToggleSwitch label={t.calculatorWinterFabric} checked={isWinterFabric} onChange={(e: any) => setIsWinterFabric(e.target.checked)} />
                                <ToggleSwitch label={t.calculatorComplexDesign} checked={isComplexDesign} onChange={(e: any) => setIsComplexDesign(e.target.checked)} />
                            </div>
                        </div>
                    </motion.div>

                    {/* RESULTS PANEL */}
                    <div className="lg:col-span-5 space-y-6 sticky top-24">
                        <motion.div
                            className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden shadow-2xl relative"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            {/* Decorative Top Gradient */}
                            <div className="h-2 w-full bg-gradient-to-r from-sky-500 via-blue-500 to-purple-600"></div>

                            <div className="p-6 md:p-8">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-sky-500/10 text-sky-500 text-sm">2</span>
                                    {t.calculatorResultTitle}
                                </h3>

                                <AnimatePresence mode="wait">
                                    {recommendation.type !== 'none' ? (
                                        <motion.div
                                            key={recommendation.type + calculatedPrice.total + calculatedPrice.discount}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="space-y-6"
                                        >
                                            {/* Recommendation Box */}
                                            <div className="bg-zinc-950/80 rounded-2xl border border-zinc-800 p-5 text-center relative overflow-hidden group">
                                                <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                                <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 relative z-10">{t.recommenderResultTitle}</h4>
                                                <div className="flex flex-col items-center justify-center gap-3 mb-3 relative z-10">
                                                    <div className="p-3 bg-zinc-900 rounded-full border border-zinc-800 text-sky-500 shadow-lg">
                                                        {recommendation.icon}
                                                    </div>
                                                    <span className="font-bold text-lg text-white">{t[recommendation.titleKey as keyof typeof t]}</span>
                                                </div>
                                                <p className="text-sm text-zinc-400 relative z-10">{t[recommendation.reasonKey as keyof typeof t]}</p>
                                            </div>

                                            {/* Pricing Section */}
                                            {(recommendation.type === 'screen' || recommendation.type === 'both') && calculatedPrice.total > 0 && (
                                                <div className="relative pt-2">
                                                    {isPriceAuthenticated && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: 'auto' }}
                                                            className="mb-4 flex justify-center"
                                                        >
                                                            <div className="inline-flex items-center gap-2 rounded-full bg-red-500/10 border border-red-500/30 px-4 py-1 text-red-400 text-xs font-medium">
                                                                <FiClock className="animate-pulse" />
                                                                <span className="font-mono">
                                                                    00:{priceAuthTimer.toString().padStart(2, '0')}
                                                                </span>
                                                            </div>
                                                        </motion.div>
                                                    )}

                                                    <div className={`transition-all duration-500 ${!isPriceAuthenticated ? 'blur-lg scale-95 opacity-50 select-none pointer-events-none grayscale' : ''}`}>
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800/50 flex flex-col items-center justify-center text-center">
                                                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 flex items-center gap-1"><FiTag /> {t.calculatorPricePerPiece}</span>
                                                                <div className="flex items-baseline gap-1">
                                                                    <span className="text-2xl font-bold text-white tracking-tight">
                                                                        <AnimatedCounter value={calculatedPrice.piece} precision={2} />
                                                                    </span>
                                                                    <span className="text-xs font-medium text-zinc-500">{t.pricingEGPCurrency}</span>
                                                                </div>
                                                            </div>
                                                            <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 p-4 rounded-2xl border border-zinc-700 flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden">
                                                                <div className="absolute inset-0 bg-sky-500/5"></div>
                                                                <span className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1 flex items-center gap-1 relative z-10"><FiDollarSign /> {t.calculatorTotalPrice}</span>
                                                                <div className="flex items-baseline gap-1 relative z-10">
                                                                    <span className="text-3xl font-extrabold text-white tracking-tight">
                                                                        <AnimatedCounter value={calculatedPrice.total} precision={0} />
                                                                    </span>
                                                                    <span className="text-xs font-medium text-zinc-400">{t.pricingEGPCurrency}</span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {calculatedPrice.discount > 0 && (
                                                            <motion.div
                                                                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                                                                className="mt-4 bg-green-500/10 border border-green-500/20 rounded-xl p-3 flex items-center justify-between text-xs"
                                                            >
                                                                <span className="flex items-center gap-1.5 text-green-400 font-bold">
                                                                    <FiPercent className="text-green-500" /> {t.calculatorDiscountApplied.replace('{discount}', calculatedPrice.discount.toString())}
                                                                </span>
                                                                <span className="text-green-300 font-medium">
                                                                    {t.calculatorDiscountValue.replace('{amount}', new Intl.NumberFormat(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(calculatedPrice.discountAmount))}
                                                                </span>
                                                            </motion.div>
                                                        )}
                                                    </div>

                                                    {!isPriceAuthenticated && (
                                                        <motion.div
                                                            initial={{ opacity: 0, scale: 0.9 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            className="absolute inset-0 z-20 flex flex-col items-center justify-center"
                                                        >
                                                            <div className="bg-zinc-900/90 backdrop-blur-xl p-6 rounded-2xl border border-zinc-700 shadow-2xl text-center max-w-[280px]">
                                                                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-400">
                                                                    <FiLock size={20} />
                                                                </div>
                                                                <button
                                                                    onClick={onUnlockPrices}
                                                                    className="btn-primary w-full py-2.5 text-sm"
                                                                >
                                                                    {t.unlockPrices}
                                                                </button>
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </div>
                                            )}

                                            {recommendation.type === 'dtf' && (
                                                <div className="bg-sky-500/5 p-5 rounded-2xl border border-sky-500/20 text-center space-y-4">
                                                    <p className="text-sm text-sky-200 leading-relaxed">{t.calculatorDtfPriceNote}</p>
                                                    <a href="#quote" className="btn-secondary w-full justify-center py-2 text-sm flex items-center gap-2">
                                                        <FiMessageSquare size={16} /> {t.heroCtaQuote}
                                                    </a>
                                                </div>
                                            )}
                                        </motion.div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-12 text-zinc-500">
                                            <div className="w-16 h-16 bg-zinc-900 rounded-full border border-zinc-800 flex items-center justify-center mb-4">
                                                <FiHash size={24} className="opacity-50" />
                                            </div>
                                            <p className="text-sm">{t.calculatorInitialPrompt}</p>
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4 flex gap-3 items-start"
                        >
                            <FiAlertTriangle className="text-yellow-500 shrink-0 mt-0.5" size={16} />
                            <p className="text-xs text-yellow-200/80 leading-relaxed">{t.pricingDisclaimer}</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PrintRecommender;
