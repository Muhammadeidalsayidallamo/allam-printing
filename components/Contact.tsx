
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../App';
import { FiMapPin, FiPhone, FiMail, FiClock, FiExternalLink, FiCopy } from 'react-icons/fi';
import { FaMoneyBillWave, FaUniversity, FaCreditCard, FaWallet } from 'react-icons/fa';
import StaggeredText from './StaggeredText';

const ContactCard = ({ icon: Icon, title, children, action, delay }: any) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        className="group bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/20"
    >
        <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-sky-500 group-hover:border-sky-500/20 transition-colors">
                <Icon size={22} />
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-2">{title}</h4>
                <div className="text-white font-medium break-words leading-relaxed">
                    {children}
                </div>
            </div>
            {action && (
                <div className="opacity-0 group-hover:opacity-100 transition-opacity self-center">
                    {action}
                </div>
            )}
        </div>
    </motion.div>
);

const PaymentBadge = ({ icon: Icon, label, color }: any) => (
    <div className="flex flex-col items-center gap-2 p-3 bg-zinc-900 border border-zinc-800 rounded-xl min-w-[80px] text-center transition-colors hover:border-zinc-700 hover:bg-zinc-800/80">
        <Icon className={`text-xl ${color}`} />
        <span className="text-[10px] font-bold text-zinc-400 uppercase">{label}</span>
    </div>
);

const Contact: React.FC = () => {
    const { t, dir } = useContext(LanguageContext);

    return (
        <section id="contact" className="py-24 md:py-32 section-bg-light relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-16">
                    <StaggeredText text={t.contactTitle} as="h2" className="text-4xl md:text-5xl font-extrabold text-white tracking-tight" />
                    <div className="mt-6 w-24 h-1 bg-gradient-to-r from-transparent via-sky-500 to-transparent mx-auto"></div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                    
                    {/* Left Column: Contact Info */}
                    <div className="lg:col-span-5 flex flex-col gap-4 order-2 lg:order-1">
                        
                        <ContactCard icon={FiPhone} title={t.contactPhone} delay={0.1}>
                            <div className="flex flex-col gap-1">
                                <a href="https://wa.me/201012379950" className="hover:text-sky-400 transition-colors text-lg" dir="ltr">+20 101 237 9950</a>
                                <a href="tel:+201551659399" className="hover:text-sky-400 transition-colors text-lg" dir="ltr">+20 155 165 9399</a>
                            </div>
                        </ContactCard>

                        <ContactCard icon={FiMapPin} title={t.contactAddress} delay={0.2} action={<FiExternalLink className="text-zinc-500" />}>
                            <a href="https://maps.app.goo.gl/e77WkL8rYn9D9x4f6" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors block leading-snug">
                                {t.contactAddressValue}
                            </a>
                        </ContactCard>

                        <ContactCard icon={FiMail} title={t.contactEmail} delay={0.3}>
                            <a href="mailto:sonmoon606@gmail.com" className="hover:text-sky-400 transition-colors break-all">sonmoon606@gmail.com</a>
                        </ContactCard>

                        <ContactCard icon={FiClock} title={t.contactWorkingHoursTitle} delay={0.4}>
                            <p className="text-zinc-200">{t.contactWorkingHoursDays}</p>
                            <p className="text-sky-400 font-bold">{t.contactWorkingHoursTime}</p>
                            <p className="text-xs text-zinc-500 mt-1">{t.contactWorkingHoursFriday}</p>
                        </ContactCard>

                        {/* Payment Methods */}
                        <motion.div 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="mt-6 pt-6 border-t border-zinc-800"
                        >
                            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">{t.paymentMethodsTitle}</h4>
                            <div className="flex flex-wrap gap-3">
                                <PaymentBadge icon={FaMoneyBillWave} label={t.paymentCash} color="text-green-500" />
                                <PaymentBadge icon={FaWallet} label={t.paymentVodafone} color="text-red-600" />
                                <PaymentBadge icon={FaCreditCard} label={t.paymentInstapay} color="text-purple-500" />
                                <PaymentBadge icon={FaUniversity} label={t.paymentBank} color="text-blue-400" />
                            </div>
                        </motion.div>

                    </div>

                    {/* Right Column: Map */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-7 order-1 lg:order-2 h-[400px] lg:h-auto min-h-[400px] relative rounded-[2rem] overflow-hidden border-2 border-zinc-800 shadow-2xl group"
                    >
                        {/* Map Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent pointer-events-none z-10 opacity-60"></div>
                        
                        {/* Interactive Hint */}
                        <div className="absolute top-4 right-4 z-20 bg-zinc-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-zinc-700 text-xs font-bold text-white shadow-lg flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <FiMapPin className="text-sky-500" />
                            {t.navContact}
                        </div>

                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13735.08631168931!2d31.5768561!3d30.4184323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f7e2c9a9d7b275%3A0x6e737c151e2bf208!2sGheitah%2C%2Markaz%2belbeis%2C%20Ash%20Sharqia%20Governorate!5e0!3m2!1sen!2seg"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Al-Ahed Printing Location"
                            className="absolute inset-0 w-full h-full"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
