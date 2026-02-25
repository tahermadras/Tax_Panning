import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronRight,
    Phone,
    Calendar,
    TrendingUp,
    Shield,
    Building2,
    Users,
    Briefcase,
    PiggyBank,
    LineChart,
    ArrowRight,
    Check,
    ChevronDown,
    Award,
    Globe,
    Clock,
    Bitcoin,
    Layers
} from 'lucide-react';
import { useState } from 'react';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

export default function Home() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const faqs = [
        {
            question: "What services does Proffitt Corner offer?",
            answer: "Proffitt Corner provides comprehensive tax planning, business advisory, fractional CFO services, crypto tax planning, entity advisory, and retirement planning solutions for individuals and businesses nationwide."
        },
        {
            question: "Do you provide year-round tax planning?",
            answer: "Yes, we specialize in proactive, year-round tax planning rather than just seasonal tax preparation. Our continuous approach helps identify opportunities throughout the year to minimize your tax burden."
        },
        {
            question: "Who needs advanced tax planning?",
            answer: "Advanced tax planning is ideal for high-income individuals, business owners, investors, and anyone with complex financial situations involving multiple income sources, investments, or business entities."
        },
        {
            question: "What is a fractional CFO?",
            answer: "A fractional CFO provides executive-level financial strategy and guidance on a part-time or project basis, giving your business access to CFO expertise without the cost of a full-time hire."
        },
        {
            question: "How are crypto assets taxed?",
            answer: "Cryptocurrency is treated as property by the IRS. This means buying, selling, trading, and even using crypto can trigger taxable events. Our specialists help navigate these complex regulations."
        },
        {
            question: "When should I review my business entity?",
            answer: "You should review your business entity structure annually, or whenever you experience significant changes in revenue, add partners, plan to raise capital, or consider selling your business."
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-20 bg-background">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(26,58,42,0.04) 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }} />
                </div>

                <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="max-w-4xl"
                    >
                        <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-8">
                            <div className="h-px w-12 bg-accent" />
                            <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Tax Planning & Advisory</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-foreground"
                        >
                            Strategic Tax Planning and Financial Advisory for{' '}
                            <span className="gradient-text">Individuals and Businesses</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-xl md:text-2xl text-text-body leading-relaxed mb-12 max-w-3xl"
                        >
                            Proactive tax strategies, business planning, and CFO-level financial guidance designed to reduce taxes and support long-term growth.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-16">
                            <button className="group bg-accent hover:bg-accent-soft text-primary px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:shadow-accent/20 flex items-center justify-center gap-2">
                                <Calendar size={20} />
                                Schedule a Consultation
                                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="group border border-border hover:border-primary text-foreground px-8 py-4 rounded-full font-medium text-lg transition-all flex items-center justify-center gap-2">
                                <Phone size={20} />
                                Speak with an Advisor
                            </button>
                        </motion.div>

                        <motion.div
                            variants={fadeInUp}
                            className="flex flex-wrap gap-8 md:gap-12"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Clock size={24} className="text-primary" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-foreground">25+</div>
                                    <div className="text-muted text-sm">Years of Experience</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Globe size={24} className="text-primary" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-foreground">Nationwide</div>
                                    <div className="text-muted text-sm">Client Base</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Award size={24} className="text-primary" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-foreground">CPA, CFP®</div>
                                    <div className="text-muted text-sm">Professional Credentials</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-6 h-10 border-2 border-muted rounded-full flex justify-center pt-2"
                    >
                        <div className="w-1.5 h-3 bg-accent rounded-full" />
                    </motion.div>
                </div>
            </section>

            {/* Core Value Proposition */}
            <section id="about" className="py-24 bg-secondary">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid lg:grid-cols-2 gap-16 items-center"
                    >
                        <div>
                            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-accent" />
                                <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Our Approach</span>
                            </motion.div>

                            <motion.h2
                                variants={fadeInUp}
                                className="font-display text-4xl md:text-5xl font-bold mb-8 text-foreground"
                            >
                                A Proactive Approach to Tax and Financial Strategy
                            </motion.h2>

                            <motion.div variants={fadeInUp} className="space-y-6 text-lg text-text-body">
                                <p>Most firms focus only on tax preparation.</p>
                                <p>Proffitt Corner focuses on year-round planning, strategy, and optimization.</p>
                                <p>Integrated personal, business, and retirement planning.</p>
                            </motion.div>
                        </div>

                        <motion.div
                            variants={fadeInUp}
                            className="grid sm:grid-cols-2 gap-6"
                        >
                            {[
                                { icon: TrendingUp, title: "Reduce tax liabilities", desc: "Strategic planning to minimize your annual tax burden through legal optimization techniques." },
                                { icon: LineChart, title: "Improve business cash flow", desc: "Enhance liquidity and working capital through smart financial management strategies." },
                                { icon: Shield, title: "Protect assets and legacy", desc: "Safeguard your wealth for future generations with comprehensive estate planning." },
                                { icon: PiggyBank, title: "Build long-term financial security", desc: "Create sustainable wealth through diversified investment and retirement strategies." }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="border border-border rounded-2xl p-6 bg-card hover:shadow-lg transition-all group"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                                        <item.icon size={28} className="text-primary" />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-2 text-foreground">{item.title}</h3>
                                    <p className="text-text-body text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Tax Planning Services */}
            <section id="services" className="py-24 bg-background">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="text-center mb-16"
                    >
                        <motion.div variants={fadeInUp} className="flex items-center justify-center gap-3 mb-6">
                            <div className="h-px w-12 bg-accent" />
                            <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Tax Planning</span>
                            <div className="h-px w-12 bg-accent" />
                        </motion.div>

                        <motion.h2
                            variants={fadeInUp}
                            className="font-display text-4xl md:text-5xl font-bold mb-6 text-foreground"
                        >
                            Comprehensive Tax Planning Services
                        </motion.h2>

                        <motion.p
                            variants={fadeInUp}
                            className="text-xl text-text-body max-w-3xl mx-auto"
                        >
                            Strategic, year-round tax planning designed to minimize liabilities and align with your financial goals.
                        </motion.p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {[
                            {
                                icon: TrendingUp,
                                title: "Advanced Tax Planning",
                                items: [
                                    { name: "Multi-year tax strategies", desc: "Long-term planning that considers your financial trajectory over multiple tax years." },
                                    { name: "High-income and complex situations", desc: "Specialized solutions for executives, professionals, and high-net-worth individuals." },
                                    { name: "Entity and trust planning", desc: "Optimize your business structure and utilize trusts for tax efficiency." }
                                ]
                            },
                            {
                                icon: Building2,
                                title: "Small Business & Corporate Tax Planning",
                                items: [
                                    { name: "Entity optimization", desc: "Choose and structure the right entity type to minimize your tax burden." },
                                    { name: "Salary vs distribution planning", desc: "Balance compensation strategies to optimize self-employment and income taxes." },
                                    { name: "Year-end tax strategies", desc: "Implement timing strategies to defer income and accelerate deductions." }
                                ]
                            },
                            {
                                icon: Users,
                                title: "Individual Tax Planning",
                                items: [
                                    { name: "Investment and capital gains planning", desc: "Manage investment timing and harvesting to minimize capital gains taxes." },
                                    { name: "Retirement contribution strategies", desc: "Maximize tax-advantaged retirement savings across all available accounts." },
                                    { name: "Charitable and estate planning", desc: "Structure giving strategies that benefit both charities and your tax situation." }
                                ]
                            }
                        ].map((service, i) => (
                            <motion.div
                                key={i}
                                variants={fadeInUp}
                                className="border border-border rounded-3xl p-8 bg-card hover:shadow-xl transition-all group"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                                    <service.icon size={32} className="text-primary" />
                                </div>
                                <h3 className="font-display text-2xl font-bold mb-6 text-foreground">{service.title}</h3>
                                <ul className="space-y-4 mb-8">
                                    {service.items.map((item, j) => (
                                        <li key={j} className="flex gap-3">
                                            <Check size={20} className="text-accent flex-shrink-0 mt-1" />
                                            <div>
                                                <span className="text-foreground font-medium">{item.name}</span>
                                                <p className="text-text-body text-sm mt-1">{item.desc}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <motion.button
                                    className="group/btn flex items-center gap-2 text-primary hover:text-primary-mid transition-colors font-medium"
                                >
                                    Learn More
                                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                                </motion.button>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Business Succession Planning */}
            <section className="py-24 bg-secondary">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid lg:grid-cols-2 gap-16 items-center"
                    >
                        <div>
                            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-accent" />
                                <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Business Planning</span>
                            </motion.div>

                            <motion.h2
                                variants={fadeInUp}
                                className="font-display text-4xl md:text-5xl font-bold mb-6 text-foreground"
                            >
                                Business Succession and Exit Strategy Planning
                            </motion.h2>

                            <motion.p
                                variants={fadeInUp}
                                className="text-xl text-text-body mb-8"
                            >
                                Plan the future of your business with tax-efficient ownership transitions and exit strategies.
                            </motion.p>

                            <motion.div variants={fadeInUp}>
                                <button className="group bg-accent hover:bg-accent-soft text-primary px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:shadow-accent/20 flex items-center gap-2">
                                    Explore Business Planning
                                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </motion.div>
                        </div>

                        <motion.div
                            variants={fadeInUp}
                            className="grid sm:grid-cols-2 gap-6"
                        >
                            {[
                                { title: "Ownership transition planning", desc: "Structured approaches to transferring business ownership while minimizing tax impact." },
                                { title: "Family succession strategies", desc: "Keep your business in the family with proper legal and financial frameworks." },
                                { title: "Tax-efficient business sales", desc: "Structure your exit to maximize after-tax proceeds from a business sale." },
                                { title: "Buy-sell agreement planning", desc: "Protect all parties with properly funded and structured buy-sell agreements." }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="border border-border rounded-2xl p-6 bg-card hover:shadow-lg transition-all"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                        <Briefcase size={20} className="text-primary" />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2 text-foreground">{item.title}</h3>
                                    <p className="text-text-body text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Retirement Planning */}
            <section className="py-24 bg-background">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid lg:grid-cols-2 gap-16 items-center"
                    >
                        <motion.div variants={fadeInUp} className="order-2 lg:order-1">
                            <div className="border border-border rounded-3xl p-8 bg-card">
                                <div className="grid grid-cols-2 gap-6">
                                    {[
                                        { title: "Annuity income planning", desc: "Create guaranteed income streams to supplement your retirement portfolio." },
                                        { title: "Life insurance retirement strategies", desc: "Leverage cash value life insurance for tax-free retirement income." },
                                        { title: "Tax-advantaged income structures", desc: "Minimize taxes on retirement distributions through strategic planning." },
                                        { title: "Estate and legacy planning", desc: "Ensure your wealth transfers efficiently to the next generation." }
                                    ].map((item, i) => (
                                        <div key={i} className="p-4 rounded-xl bg-secondary">
                                            <h4 className="font-semibold mb-2 text-foreground">{item.title}</h4>
                                            <p className="text-text-body text-sm">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        <div className="order-1 lg:order-2">
                            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-accent" />
                                <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Retirement</span>
                            </motion.div>

                            <motion.h2
                                variants={fadeInUp}
                                className="font-display text-4xl md:text-5xl font-bold mb-6 text-foreground"
                            >
                                Retirement Planning with Annuities and Life Insurance
                            </motion.h2>

                            <motion.p
                                variants={fadeInUp}
                                className="text-xl text-text-body mb-8"
                            >
                                Build a predictable, tax-efficient retirement income strategy using insurance-based solutions.
                            </motion.p>

                            <motion.div variants={fadeInUp}>
                                <button className="group bg-accent hover:bg-accent-soft text-primary px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:shadow-accent/20 flex items-center gap-2">
                                    View Retirement Planning Options
                                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Additional Advisory Services */}
            <section className="py-24 bg-secondary">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="text-center mb-16"
                    >
                        <motion.div variants={fadeInUp} className="flex items-center justify-center gap-3 mb-6">
                            <div className="h-px w-12 bg-accent" />
                            <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Advisory Services</span>
                            <div className="h-px w-12 bg-accent" />
                        </motion.div>

                        <motion.h2
                            variants={fadeInUp}
                            className="font-display text-4xl md:text-5xl font-bold text-foreground"
                        >
                            Strategic Financial and Entity Advisory Services
                        </motion.h2>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {[
                            {
                                icon: LineChart,
                                title: "Fractional CFO Services",
                                items: [
                                    { name: "Executive-level financial strategy", desc: "Access C-suite financial expertise without the full-time executive cost." },
                                    { name: "Cash flow forecasting", desc: "Predict and plan for future cash needs with accurate financial modeling." },
                                    { name: "Budgeting and KPI tracking", desc: "Implement metrics-driven management to achieve your business goals." }
                                ]
                            },
                            {
                                icon: Bitcoin,
                                title: "Digital Asset Taxation",
                                items: [
                                    { name: "Crypto and NFT tax planning", desc: "Navigate the complex tax landscape of digital asset transactions." },
                                    { name: "Stablecoin and DeFi reporting", desc: "Properly report yield farming, staking, and DeFi protocol interactions." },
                                    { name: "IRS-compliant filings", desc: "Ensure your crypto tax reporting meets all current IRS requirements." }
                                ]
                            },
                            {
                                icon: Layers,
                                title: "Entity Advisory",
                                items: [
                                    { name: "Business structure selection", desc: "Choose the optimal entity type based on your specific situation and goals." },
                                    { name: "LLC, S-Corp, and C-Corp planning", desc: "Understand the tax implications of each structure for your business." },
                                    { name: "Entity restructuring strategies", desc: "Reorganize existing entities to improve tax efficiency and liability protection." }
                                ]
                            }
                        ].map((service, i) => (
                            <motion.div
                                key={i}
                                variants={fadeInUp}
                                className="border border-border rounded-3xl p-8 bg-card hover:shadow-xl transition-all group"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                                    <service.icon size={32} className="text-primary" />
                                </div>
                                <h3 className="font-display text-2xl font-bold mb-6 text-foreground">{service.title}</h3>
                                <ul className="space-y-4 mb-8">
                                    {service.items.map((item, j) => (
                                        <li key={j} className="flex gap-3">
                                            <Check size={20} className="text-accent flex-shrink-0 mt-1" />
                                            <div>
                                                <span className="text-foreground font-medium">{item.name}</span>
                                                <p className="text-text-body text-sm mt-1">{item.desc}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <button className="group/btn flex items-center gap-2 text-primary hover:text-primary-mid transition-colors font-medium">
                                    Learn More
                                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-background border-t border-border">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid lg:grid-cols-2 gap-16 items-center"
                    >
                        <div>
                            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-accent" />
                                <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Why Us</span>
                            </motion.div>

                            <motion.h2
                                variants={fadeInUp}
                                className="font-display text-4xl md:text-5xl font-bold mb-8 text-foreground"
                            >
                                Why Clients Trust Proffitt Corner
                            </motion.h2>

                            <motion.div variants={fadeInUp} className="space-y-6">
                                {[
                                    { title: "Year-round proactive tax planning", desc: "We don't wait until tax season—we plan throughout the year to maximize savings." },
                                    { title: "Integrated personal and business strategies", desc: "Holistic approach that considers all aspects of your financial life." },
                                    { title: "Advanced planning for complex situations", desc: "Expertise in handling sophisticated tax scenarios and multi-entity structures." },
                                    { title: "CFO-level financial expertise", desc: "Strategic guidance typically reserved for large corporations." },
                                    { title: "Personalized advisory approach", desc: "Tailored solutions based on your unique goals and circumstances." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                                            <Check size={18} className="text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1 text-foreground">{item.title}</h3>
                                            <p className="text-text-body text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        <motion.div
                            variants={fadeInUp}
                            className="relative"
                        >
                            <div className="border border-border rounded-3xl p-8 bg-card shadow-lg">
                                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                                            <Award size={48} className="text-primary" />
                                        </div>
                                        <div className="font-display text-4xl font-bold mb-2 text-foreground">Trusted Advisors</div>
                                        <p className="text-text-body">Building lasting relationships through exceptional service</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Our Process */}
            <section id="process" className="py-24 bg-secondary">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="text-center mb-16"
                    >
                        <motion.div variants={fadeInUp} className="flex items-center justify-center gap-3 mb-6">
                            <div className="h-px w-12 bg-accent" />
                            <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">How We Work</span>
                            <div className="h-px w-12 bg-accent" />
                        </motion.div>

                        <motion.h2
                            variants={fadeInUp}
                            className="font-display text-4xl md:text-5xl font-bold text-foreground"
                        >
                            Our Strategic Advisory Process
                        </motion.h2>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid md:grid-cols-4 gap-8"
                    >
                        {[
                            { step: "01", title: "Discovery", desc: "Review your financial and business situation.", detail: "We conduct a comprehensive analysis of your current financial position, goals, and challenges." },
                            { step: "02", title: "Strategy Development", desc: "Create a customized tax and financial plan.", detail: "Our team develops tailored strategies designed to achieve your specific objectives." },
                            { step: "03", title: "Implementation", desc: "Execute strategies to reduce taxes and improve outcomes.", detail: "We work alongside you to put the plan into action with precision and care." },
                            { step: "04", title: "Ongoing Support", desc: "Continuous monitoring and year-round planning.", detail: "Regular reviews ensure your strategy adapts to changes in your life and tax laws." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                variants={fadeInUp}
                                className="relative"
                            >
                                <div className="border border-border rounded-3xl p-8 bg-card h-full hover:shadow-lg transition-all">
                                    <div className="font-display text-6xl font-bold text-accent/30 mb-4">{item.step}</div>
                                    <h3 className="font-display text-2xl font-bold mb-3 text-foreground">{item.title}</h3>
                                    <p className="text-foreground mb-2">{item.desc}</p>
                                    <p className="text-text-body text-sm">{item.detail}</p>
                                </div>
                                {i < 3 && (
                                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                                        <ChevronRight size={24} className="text-accent" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* FAQ Section */}
            <section id="insights" className="py-24 bg-background border-t border-border">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="text-center mb-16"
                    >
                        <motion.div variants={fadeInUp} className="flex items-center justify-center gap-3 mb-6">
                            <div className="h-px w-12 bg-accent" />
                            <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Insights</span>
                            <div className="h-px w-12 bg-accent" />
                        </motion.div>

                        <motion.h2
                            variants={fadeInUp}
                            className="font-display text-4xl md:text-5xl font-bold mb-6 text-foreground"
                        >
                            Frequently Asked Questions
                        </motion.h2>
                    </motion.div>

                    <div className="max-w-3xl mx-auto">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                className="mb-4"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all text-left"
                                >
                                    <span className="font-semibold text-lg text-foreground">{faq.question}</span>
                                    <ChevronDown
                                        size={20}
                                        className={`text-accent transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-6 text-text-body leading-relaxed">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="contact" className="py-24 border-t border-border bg-primary">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

                        <motion.div variants={fadeInUp} className="max-w-3xl mx-auto relative z-10">
                            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 text-white">
                                Ready to Optimize Your Financial Future?
                            </h2>
                            <p className="text-xl text-white/70 mb-12">
                                Schedule a consultation today to explore proactive tax strategies and expert business advisory.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                                <div className="flex items-center gap-2 text-white/80">
                                    <Check size={20} className="text-accent" />
                                    <span>Reduce tax liabilities</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/80">
                                    <Check size={20} className="text-accent" />
                                    <span>Improve financial clarity</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/80">
                                    <Check size={20} className="text-accent" />
                                    <span>Plan for long-term success</span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="group bg-accent hover:bg-accent-soft text-primary px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:shadow-accent/20 flex items-center justify-center gap-2">
                                    <Calendar size={20} />
                                    Schedule Your Consultation
                                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="group border border-white/30 hover:border-accent text-white px-8 py-4 rounded-full font-medium text-lg transition-all flex items-center justify-center gap-2">
                                    <Phone size={20} />
                                    Call Our Team
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
