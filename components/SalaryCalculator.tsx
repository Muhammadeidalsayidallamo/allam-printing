
import React, { useState, useMemo, useContext, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiKey, FiAlertCircle, FiClock, FiDollarSign, FiActivity, FiMinusCircle, FiPlusCircle, FiLock, FiSettings, FiPackage, FiZap, FiTarget, FiPercent, FiInfo, FiLayers, FiCheckCircle, FiEdit3, FiTrendingUp, FiUserCheck, FiZapOff, FiShoppingBag, FiTruck } from 'react-icons/fi';
import { FaCoins, FaCalculator, FaMoneyBillWave, FaIndustry, FaDolly, FaUsersCog, FaTools } from 'react-icons/fa';
import StaggeredText from './StaggeredText';

// --- Utility Components ---
const AnimatedCounter = ({ value, prefix = '', suffix = '', precision = 2 }) => {
    const spring = useSpring(value, { mass: 0.8, stiffness: 100, damping: 20 });
    const display = useTransform(spring, (current) => {
        const formatter = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: precision,
            maximumFractionDigits: precision,
        });
        return `${prefix}${formatter.format(Number(current))}${suffix}`;
    });
    useEffect(() => { spring.set(value); }, [spring, value]);
    return <motion.span>{display}</motion.span>;
};

const CardWrapper = ({ title, icon: Icon, children, colorClass = "text-sky-500", badge }: any) => (
    <div className="bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/80 rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden group transition-all hover:border-zinc-700 shadow-xl">
        <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl bg-zinc-950 border border-zinc-800 ${colorClass} group-hover:scale-110 transition-transform`}>
                    <Icon size={20} />
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
            </div>
            {badge && <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-black uppercase rounded-full border border-zinc-700">{badge}</span>}
        </div>
        <div className="space-y-6">
            {children}
        </div>
    </div>
);

const InputField = ({ label, value, onChange, suffix, placeholder, hint, type = "number", step = "1" }: any) => (
    <div className="space-y-1.5">
        <div className="flex justify-between">
            <label className="text-[11px] font-black text-zinc-500 uppercase tracking-widest">{label}</label>
            {hint && <span className="text-[9px] text-zinc-600 italic font-medium">{hint}</span>}
        </div>
        <div className="relative group/input">
            <input
                type={type}
                step={step}
                value={value}
                onChange={onChange}
                className="w-full bg-zinc-950 border border-zinc-800 group-hover/input:border-zinc-700 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/20 rounded-xl py-3.5 px-4 text-white font-mono text-sm outline-none transition-all"
                placeholder={placeholder || "0"}
            />
            {suffix && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-zinc-600 uppercase pointer-events-none rtl:right-auto rtl:left-4">
                    {suffix}
                </span>
            )}
        </div>
    </div>
);

const validPasswords = ['01208805931', '2002', 'admin'];

const SalaryCalculator: React.FC = () => {
    const { t, language, dir } = useContext(LanguageContext);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [shake, setShake] = useState(false);
    const [activeTab, setActiveTab] = useState<'salaries' | 'production'>('salaries');

    // --- State: Salary ---
    const [dailyWage, setDailyWage] = useState<number | ''>('');
    const [workDays, setWorkDays] = useState<number | ''>(26);
    const [manualHourlyRate, setManualHourlyRate] = useState<number | ''>(''); 
    const [overtimeMultiplier, setOvertimeMultiplier] = useState<number | ''>(1.5);
    const [lateHours, setLateHours] = useState<number | ''>('');
    const [lateMinutes, setLateMinutes] = useState<number | ''>('');
    const [overtimeHours, setOvertimeHours] = useState<number | ''>('');
    const [overtimeMinutes, setOvertimeMinutes] = useState<number | ''>('');
    const [unauthorizedAbsence, setUnauthorizedAbsence] = useState<number | ''>('');
    const [otherDeductions, setOtherDeductions] = useState<number | ''>('');

    // --- State: Production ---
    const [prodQuantity, setProdQuantity] = useState<number | ''>(100);
    const [prodNumColors, setProdNumColors] = useState<number | ''>(1);
    const [prodWastage, setProdWastage] = useState<number | ''>(2);
    const [inkPriceKg, setInkPriceKg] = useState<number | ''>(450);
    const [inkUsageGrams, setInkUsageGrams] = useState<number | ''>(3);
    const [cleaningPerColor, setCleaningPerColor] = useState<number | ''>(15); 
    const [packagingPerUnit, setPackagingPerUnit] = useState<number | ''>(1.5); 
    const [electricityPerUnit, setElectricityPerUnit] = useState<number | ''>(0.5);
    const [directLaborCost, setDirectLaborCost] = useState<number | ''>(0); 
    const [rentDeprPerUnit, setRentDeprPerUnit] = useState<number | ''>(0.5);
    const [targetMargin, setTargetMargin] = useState<number | ''>(30);

    // --- Logic: Salary ---
    const salaryData = useMemo(() => {
        const dw = Number(dailyWage) || 0;
        const wd = Number(workDays) || 0;
        const lh = Number(lateHours) || 0;
        const lm = Number(lateMinutes) || 0;
        const oh = Number(overtimeHours) || 0;
        const om = Number(overtimeMinutes) || 0;
        const ua = Number(unauthorizedAbsence) || 0;
        const od = Number(otherDeductions) || 0;
        const multiplier = overtimeMultiplier === '' ? 1.5 : Number(overtimeMultiplier);

        const autoHourly = dw / 8;
        const baseHourly = manualHourlyRate !== '' ? Number(manualHourlyRate) : autoHourly;
        const overtimeRate = baseHourly * multiplier;

        const baseSalaryTotal = dw * wd;
        const lateDeduction = ((lh * 60) + lm) / 60 * baseHourly;
        const overtimePay = ((oh * 60) + om) / 60 * overtimeRate;
        const absenceDeduction = ua * dw * 2;
        
        const netSalary = baseSalaryTotal + overtimePay - lateDeduction - absenceDeduction - od;

        return { baseHourly, overtimeRate, baseSalaryTotal, lateDeduction, absenceDeduction, overtimePay, netSalary, autoHourly, multiplier };
    }, [dailyWage, workDays, manualHourlyRate, overtimeMultiplier, lateHours, lateMinutes, overtimeHours, overtimeMinutes, unauthorizedAbsence, otherDeductions]);

    // --- Logic: Production ---
    const prodData = useMemo(() => {
        const qty = Number(prodQuantity) || 1;
        const clrs = Number(prodNumColors) || 1;
        
        // Screens fixed cost: 500 up to 5 colors, +100 each color after
        const screenFixedCost = clrs <= 5 ? 500 : 500 + ((clrs - 5) * 100);
        
        // Total Setup (Screens + Cleaning time)
        const setupTotal = screenFixedCost + (Number(cleaningPerColor) * clrs);
        
        // Ink Cost: (Price / 1000g) * (Grams per piece) * (Number of Colors)
        const inkCostPerUnit = (Number(inkPriceKg) / 1000) * Number(inkUsageGrams) * clrs;
        
        // Total Direct Material & Overhead per unit
        const overheadsPerUnit = Number(packagingPerUnit) + Number(electricityPerUnit) + Number(rentDeprPerUnit);
        
        // Total Manufacturing Cost
        const laborTotal = Number(directLaborCost); // Total daily labor for the job
        const manufacturingTotal = setupTotal + (inkCostPerUnit * qty) + (overheadsPerUnit * qty) + laborTotal;
        
        // Wastage (applied on total manufacturing)
        const wastageTotal = manufacturingTotal * (Number(prodWastage) / 100);
        
        const totalFinalCost = manufacturingTotal + wastageTotal;
        const costPerUnit = totalFinalCost / qty;
        
        // Sale Price Logic
        const margin = Number(targetMargin) || 0;
        const salePrice = margin < 100 ? costPerUnit / (1 - (margin / 100)) : costPerUnit * 2;
        const profitTotal = (salePrice * qty) - totalFinalCost;

        return { setupTotal, screenFixedCost, totalFinalCost, costPerUnit, salePrice, profitTotal, wastageTotal, inkCostPerUnit };
    }, [prodQuantity, prodNumColors, prodWastage, inkPriceKg, inkUsageGrams, cleaningPerColor, packagingPerUnit, electricityPerUnit, directLaborCost, rentDeprPerUnit, targetMargin]);

    const handleAuth = (e: React.FormEvent) => {
        e.preventDefault();
        if (validPasswords.includes(password.trim())) {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError(t.salaryAuthError);
            setShake(true);
            setTimeout(() => setShake(false), 500);
        }
    };

    if (!isAuthenticated) {
        return (
            <section id="salary-calculator" className="py-24 bg-zinc-950 flex items-center justify-center min-h-[70vh]">
                <motion.div animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}} className="w-full max-w-md p-8 bg-zinc-900 rounded-[2.5rem] border border-zinc-800 shadow-2xl text-center">
                    <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6 border border-zinc-700 shadow-inner">
                        <FiLock className="text-sky-500" size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">{t.salaryAuthTitle}</h2>
                    <p className="text-zinc-500 text-sm mb-8">{t.salaryAuthSubtitle}</p>
                    <form onSubmit={handleAuth} className="space-y-4">
                        <input 
                            type="password" 
                            className="w-full bg-zinc-950 border border-zinc-800 focus:border-sky-500 rounded-2xl py-4 px-6 text-white text-center tracking-[0.5em] outline-none transition-all"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoFocus
                        />
                        {error && <p className="text-red-400 text-xs">{error}</p>}
                        <button type="submit" className="w-full py-4 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-2xl transition-all active:scale-95 shadow-lg shadow-sky-500/20">
                            {t.salaryAuthSubmit}
                        </button>
                    </form>
                </motion.div>
            </section>
        );
    }

    return (
        <section id="salary-calculator" className="py-20 md:py-32 bg-zinc-950 min-h-screen relative overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col items-center mb-16">
                    <div className="bg-zinc-900/80 p-1.5 rounded-[1.5rem] border border-zinc-800 flex shadow-2xl mb-12">
                        <button onClick={() => setActiveTab('salaries')} className={`flex items-center gap-3 px-8 py-3.5 rounded-[1.2rem] text-sm font-black transition-all ${activeTab === 'salaries' ? 'bg-sky-500 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>
                            <FaUsersCog size={16}/> {t.adminTabSalaries}
                        </button>
                        <button onClick={() => setActiveTab('production')} className={`flex items-center gap-3 px-8 py-3.5 rounded-[1.2rem] text-sm font-black transition-all ${activeTab === 'production' ? 'bg-sky-500 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>
                            <FaIndustry size={16}/> {t.adminTabProduction}
                        </button>
                    </div>
                    <div className="text-center">
                        <StaggeredText text={activeTab === 'salaries' ? t.salaryTitle : t.prodTitle} as="h2" className="text-4xl md:text-6xl font-black text-white tracking-tighter" />
                        <p className="text-zinc-500 mt-4 text-lg font-light max-w-xl">{activeTab === 'salaries' ? t.salarySubtitle : t.prodSubtitle}</p>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'salaries' ? (
                        <motion.div key="salary" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="grid lg:grid-cols-12 gap-8 items-start max-w-7xl mx-auto">
                            <div className="lg:col-span-8 space-y-8">
                                <CardWrapper title={t.salaryGroupBasic} icon={FaCoins} badge="Basic Data">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <InputField label={t.salaryDailyWage} value={dailyWage} onChange={(e:any)=>setDailyWage(e.target.value===''? '':parseFloat(e.target.value))} suffix={t.egpUnit}/>
                                        <InputField label={t.salaryWorkDays} value={workDays} onChange={(e:any)=>setWorkDays(e.target.value===''? '':parseInt(e.target.value))} suffix={t.salarySuffixDays}/>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-zinc-800/50">
                                        <InputField label={t.salaryHourlyRate} value={manualHourlyRate} onChange={(e:any)=>setManualHourlyRate(e.target.value===''? '':parseFloat(e.target.value))} suffix={t.egpUnit} hint={dailyWage ? `Auto: ${salaryData.autoHourly.toFixed(2)}` : "Optional"} placeholder="Leave for auto calculation"/>
                                        <InputField label={t.salaryOvertimeMultiplier} value={overtimeMultiplier} onChange={(e:any)=>setOvertimeMultiplier(e.target.value===''? '':parseFloat(e.target.value))} step="0.1" suffix="X" hint="Default: 1.5" placeholder="1.5"/>
                                    </div>
                                </CardWrapper>

                                <CardWrapper title={t.salaryGroupTime} icon={FiClock} colorClass="text-sky-400" badge="Timeline">
                                    <div className="grid md:grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center px-1"><span className="text-xs font-black text-rose-500 uppercase tracking-widest">{t.salaryLateTime}</span></div>
                                            <div className="flex gap-4">
                                                <div className="flex-1"><InputField label={t.salaryHours} value={lateHours} onChange={(e:any)=>setLateHours(e.target.value===''? '':parseFloat(e.target.value))} placeholder="00" suffix="h"/></div>
                                                <div className="flex-1"><InputField label={t.salaryMinutes} value={lateMinutes} onChange={(e:any)=>setLateMinutes(e.target.value===''? '':parseFloat(e.target.value))} placeholder="00" suffix="m"/></div>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center px-1"><span className="text-xs font-black text-emerald-500 uppercase tracking-widest">{t.salaryOvertime}</span></div>
                                            <div className="flex gap-4">
                                                <div className="flex-1"><InputField label={t.salaryHours} value={overtimeHours} onChange={(e:any)=>setOvertimeHours(e.target.value===''? '':parseFloat(e.target.value))} placeholder="00" suffix="h"/></div>
                                                <div className="flex-1"><InputField label={t.salaryMinutes} value={overtimeMinutes} onChange={(e:any)=>setOvertimeMinutes(e.target.value===''? '':parseFloat(e.target.value))} placeholder="00" suffix="m"/></div>
                                            </div>
                                        </div>
                                    </div>
                                </CardWrapper>

                                <CardWrapper title={t.salaryGroupAdjustments} icon={FiMinusCircle} colorClass="text-rose-600">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <InputField label={t.salaryAbsenceDays} value={unauthorizedAbsence} onChange={(e:any)=>setUnauthorizedAbsence(e.target.value===''? '':parseInt(e.target.value))} suffix={t.salarySuffixDays} hint={t.salaryAbsenceDaysNote}/>
                                        <InputField label={t.salaryOtherDeductions} value={otherDeductions} onChange={(e:any)=>setOtherDeductions(e.target.value===''? '':parseFloat(e.target.value))} suffix={t.egpUnit} hint="Advances or penalties"/>
                                    </div>
                                </CardWrapper>
                            </div>

                            <div className="lg:col-span-4 lg:sticky lg:top-24">
                                <div className="bg-zinc-900 rounded-[2.5rem] border border-zinc-800 overflow-hidden shadow-2xl flex flex-col h-full">
                                    <div className="bg-zinc-950 p-8 border-b border-zinc-800">
                                        <div className="flex items-center gap-3 mb-8"><div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg"><FaMoneyBillWave /></div><h3 className="text-lg font-bold text-white uppercase tracking-tight">{t.salaryCalculationResult}</h3></div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800 text-center"><div className="text-[10px] text-zinc-500 font-black uppercase mb-1">{t.salaryHourlyRate}</div><div className="text-xl font-mono font-bold text-white"><AnimatedCounter value={salaryData.baseHourly} /></div></div>
                                            <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800 text-center"><div className="text-[10px] text-zinc-500 font-black uppercase mb-1">{t.salaryOvertimeRate}</div><div className="text-xl font-mono font-bold text-emerald-400"><AnimatedCounter value={salaryData.overtimeRate} /></div></div>
                                        </div>
                                    </div>
                                    <div className="p-8 space-y-5 bg-zinc-900/50 flex-grow">
                                        <div className="flex justify-between items-center py-2 border-b border-zinc-800/50"><span className="text-zinc-500 text-sm font-medium">{t.salaryBaseSalary}</span><span className="text-white font-mono font-bold"><AnimatedCounter value={salaryData.baseSalaryTotal} /></span></div>
                                        <div className="flex justify-between items-center py-2 border-b border-zinc-800/50"><div className="flex items-center gap-2"><FiPlusCircle className="text-emerald-500" /><span className="text-zinc-400 text-sm font-medium">{t.salaryTotalOvertime}</span></div><span className="text-emerald-400 font-mono font-bold">+<AnimatedCounter value={salaryData.overtimePay} /></span></div>
                                        <div className="flex justify-between items-center py-2 border-b border-zinc-800/50"><div className="flex items-center gap-2"><FiMinusCircle className="text-rose-500" /><span className="text-zinc-400 text-sm font-medium">{t.salaryLateTimeDeduction}</span></div><span className="text-rose-400 font-mono font-bold">-<AnimatedCounter value={salaryData.lateDeduction} /></span></div>
                                        <div className="flex justify-between items-center py-2 border-b border-zinc-800/50"><div className="flex items-center gap-2"><FiMinusCircle className="text-rose-700" /><span className="text-zinc-400 text-sm font-medium">{t.salaryAbsenceDeduction}</span></div><span className="text-rose-700 font-mono font-bold">-<AnimatedCounter value={salaryData.absenceDeduction} /></span></div>
                                    </div>
                                    <div className="bg-gradient-to-br from-indigo-600 via-sky-600 to-blue-800 p-10 text-center relative overflow-hidden"><span className="text-sky-100 text-[10px] font-black uppercase tracking-[0.4em] mb-3 block">{t.salaryNetSalary}</span><div className="text-5xl font-black text-white tracking-tighter flex items-center justify-center gap-3"><AnimatedCounter value={salaryData.netSalary} precision={2} /><span className="text-xl opacity-60 font-medium">{t.egpUnit}</span></div></div>
                                    <div className="text-[10px] text-zinc-600 text-center font-bold uppercase tracking-widest mt-8 py-4 border-t border-zinc-800/50">{t.devSignature}</div>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div key="prod" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid lg:grid-cols-12 gap-8 items-start max-w-7xl mx-auto">
                            <div className="lg:col-span-8 space-y-8">
                                <CardWrapper title={t.prodQuantity} icon={FiShoppingBag} colorClass="text-sky-400">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <InputField label={t.prodQuantity} value={prodQuantity} onChange={(e:any)=>setProdQuantity(e.target.value===''? '':parseInt(e.target.value))} placeholder="100" hint={t.prodHintQuantity}/>
                                        <InputField label={t.recommenderColorsLabel} value={prodNumColors} onChange={(e:any)=>setProdNumColors(e.target.value===''? '':parseInt(e.target.value))} placeholder="1" hint={t.prodHintColors}/>
                                    </div>
                                    <div className="pt-4 border-t border-zinc-800/50">
                                        <InputField label={t.prodHintWastage} value={prodWastage} onChange={(e:any)=>setProdWastage(e.target.value===''? '':parseFloat(e.target.value))} suffix="%" hint={t.prodHintWastage}/>
                                    </div>
                                </CardWrapper>

                                <CardWrapper title={t.prodMaterialTitle} icon={FiPackage} colorClass="text-emerald-500">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <InputField label={t.prodInkPrice} value={inkPriceKg} onChange={(e:any)=>setInkPriceKg(e.target.value===''? '':parseFloat(e.target.value))} suffix={t.egpUnit} hint={t.prodHintInkPrice}/>
                                        <InputField label={t.prodInkUsage} value={inkUsageGrams} onChange={(e:any)=>setInkUsageGrams(e.target.value===''? '':parseFloat(e.target.value))} suffix="G" hint={t.prodHintInkUsage}/>
                                    </div>
                                    <div className="pt-4 border-t border-zinc-800/50">
                                        <InputField label={t.quoteFormPrintTypeDTF} value={packagingPerUnit} onChange={(e:any)=>setPackagingPerUnit(e.target.value===''? '':parseFloat(e.target.value))} suffix={t.egpUnit} hint={t.prodHintPackaging}/>
                                    </div>
                                </CardWrapper>

                                <CardWrapper title={t.processStep3Title} icon={FiSettings} colorClass="text-amber-500" badge="Auto Prep">
                                    <div className="mb-6 p-5 bg-amber-500/10 border border-amber-500/20 rounded-[1.5rem] flex items-start gap-4">
                                        <FiInfo className="text-amber-500 shrink-0 mt-1" />
                                        <p className="text-xs text-amber-200/80 leading-relaxed font-medium">Attention: screen costs are automated <span className="font-mono text-white underline decoration-amber-500/50 underline-offset-4">500 EGP</span> for first 5 colors, then 100 per extra color.</p>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <InputField label={t.prodHintCleaning} value={cleaningPerColor} onChange={(e:any)=>setCleaningPerColor(e.target.value===''? '':parseFloat(e.target.value))} suffix={t.egpUnit} hint={t.prodHintCleaning}/>
                                        <InputField label={t.prodDirectLabor} value={directLaborCost} onChange={(e:any)=>setDirectLaborCost(e.target.value===''? '':parseFloat(e.target.value))} suffix={t.egpUnit} hint={t.prodHintDirectLabor}/>
                                    </div>
                                </CardWrapper>

                                <CardWrapper title={t.prodTotalOperatingCost} icon={FiZap} colorClass="text-purple-500">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <InputField label={t.prodElectricity} value={electricityPerUnit} onChange={(e:any)=>setElectricityPerUnit(e.target.value===''? '':parseFloat(e.target.value))} suffix={t.egpUnit} hint={t.prodHintElectricity}/>
                                        <InputField label={t.prodRentDepreciation} value={rentDeprPerUnit} onChange={(e:any)=>setRentDeprPerUnit(e.target.value===''? '':parseFloat(e.target.value))} suffix={t.egpUnit} hint={t.prodHintRent}/>
                                    </div>
                                    <div className="pt-8 space-y-4">
                                        <div className="flex justify-between items-center"><label className="text-[11px] font-black text-zinc-500 uppercase tracking-widest">{t.prodTargetMargin}</label><span className="text-purple-400 font-black font-mono text-lg">{targetMargin}%</span></div>
                                        <input type="range" min="5" max="95" step="1" value={targetMargin} onChange={(e)=>setTargetMargin(parseInt(e.target.value))} className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500 shadow-inner"/>
                                    </div>
                                </CardWrapper>
                            </div>

                            <div className="lg:col-span-4 lg:sticky lg:top-24">
                                <div className="bg-zinc-900 rounded-[2.5rem] border border-zinc-800 overflow-hidden shadow-2xl flex flex-col h-full group/prodres">
                                    <div className="bg-zinc-950 p-8 border-b border-zinc-800 text-center">
                                        <div className="w-16 h-16 bg-sky-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-sky-500/20 shadow-inner group-hover/prodres:scale-110 transition-transform duration-500"><FiTarget className="text-sky-500" size={32} /></div>
                                        <h3 className="text-xl font-black text-white tracking-tight">{t.prodResultTitle}</h3>
                                    </div>
                                    <div className="p-8 space-y-6 bg-zinc-900/50 flex-grow">
                                        <div className="flex justify-between items-center pb-4 border-b border-zinc-800/50"><span className="text-zinc-500 text-sm font-medium">Total Setup:</span><span className="text-white font-mono font-bold"><AnimatedCounter value={prodData.setupTotal} /></span></div>
                                        <div className="flex justify-between items-center pb-4 border-b border-zinc-800/50"><span className="text-zinc-500 text-sm font-medium">Ink/Piece:</span><span className="text-emerald-400 font-mono font-bold"><AnimatedCounter value={prodData.inkCostPerUnit} /></span></div>
                                        <div className="pt-4 flex flex-col items-center justify-center p-6 bg-zinc-950 rounded-2xl border border-zinc-800 shadow-inner"><span className="text-[10px] text-zinc-500 font-black uppercase mb-1">{t.prodCostPerUnit}</span><div className="text-3xl font-black text-white tracking-tighter"><AnimatedCounter value={prodData.costPerUnit} precision={2} /><span className="text-sm opacity-40 ml-2">{t.egpUnit}</span></div></div>
                                    </div>
                                    <div className="p-10 bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 text-center relative overflow-hidden group/price">
                                        <span className="text-emerald-100 text-[10px] font-black uppercase tracking-[0.3em] mb-4 block">{t.prodFairPrice}</span>
                                        <div className="text-6xl font-black text-white tracking-tighter mb-8 drop-shadow-lg"><AnimatedCounter value={prodData.salePrice} precision={0} /><span className="text-xl opacity-60 font-medium ml-2">{t.egpUnit}</span></div>
                                        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10"><div className="text-start"><span className="block text-[9px] text-emerald-200/60 uppercase font-black tracking-widest">{t.prodTotalProfit}</span><span className="text-white font-mono font-bold text-xl"><AnimatedCounter value={prodData.profitTotal} precision={0} /></span></div><div className="text-end"><span className="block text-[9px] text-emerald-200/60 uppercase font-black tracking-widest">{t.prodMargin}</span><span className="text-white font-mono font-bold text-xl">{targetMargin}%</span></div></div>
                                    </div>
                                    <div className="text-[10px] text-zinc-600 text-center font-bold uppercase tracking-widest py-4 border-t border-zinc-800/50 bg-zinc-950">{t.devSignature}</div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default SalaryCalculator;
