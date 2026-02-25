import { motion } from 'framer-motion';
import {
    TrendingUp,
    ChevronRight,
    Phone,
    Calendar
} from 'lucide-react';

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

export default function TaxPlanningServices() {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden bg-background">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
                    <div className="absolute top-[-40px] right-12 text-[20vw] font-display font-bold text-primary/5 select-none pointer-events-none">
                        §
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid lg:grid-cols-[1fr,480px] gap-16 items-start">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                        >
                            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-accent" />
                                <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Tax Planning Services</span>
                            </motion.div>

                            <motion.h1
                                variants={fadeInUp}
                                className="font-display text-5xl md:text-6xl font-bold leading-tight mb-8 text-foreground"
                            >
                                Strategic Tax Planning for <span className="italic text-primary">Individuals</span> and Businesses
                            </motion.h1>

                            <motion.p
                                variants={fadeInUp}
                                className="text-xl text-text-body leading-relaxed mb-10 max-w-2xl"
                            >
                                Proactive, year-round tax strategies designed to reduce liabilities and build long-term wealth.
                            </motion.p>

                            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-16">
                                <button className="group bg-accent hover:bg-accent-soft text-primary px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:shadow-accent/20 flex items-center justify-center gap-2">
                                    <Calendar size={20} />
                                    Schedule a Consultation
                                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="group border border-border hover:border-primary text-foreground px-8 py-4 rounded-full font-medium text-lg transition-all flex items-center justify-center gap-2">
                                    <Phone size={20} />
                                    Talk to a Tax Advisor
                                </button>
                            </motion.div>

                            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-1 border border-border rounded-xl overflow-hidden bg-card">
                                {[
                                    { num: "20+", label: "Years of Experience" },
                                    { num: "1,400+", label: "Clients Served" },
                                    { num: "CPA / EA", label: "Advisor Credentials" }
                                ].map((stat, i) => (
                                    <div key={i} className="p-6 text-center border-r border-border last:border-0">
                                        <div className="font-display text-2xl font-bold text-primary mb-1">{stat.num}</div>
                                        <div className="text-[10px] text-muted uppercase tracking-wider">{stat.label}</div>
                                    </div>
                                ))}
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                            className="grid gap-4 pt-12"
                        >
                            <div className="border border-border rounded-2xl p-8 bg-card flex flex-col items-center justify-center text-center h-48">
                                <div className="text-primary/40 text-xs uppercase tracking-widest font-medium mb-2">Image Placeholder</div>
                                <div className="w-12 h-px bg-primary/20" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { title: "Reduce tax liabilities", desc: "Strategic planning to minimize your annual tax burden." },
                                    { title: "Improve cash flow", desc: "Enhance liquidity through smart financial management." },
                                    { title: "Protect assets", desc: "Safeguard wealth for future generations." },
                                    { title: "Security", desc: "Create sustainable wealth through diversified strategies." }
                                ].map((item, i) => (
                                    <div key={i} className="border border-border rounded-xl p-6 bg-card group hover:shadow-lg transition-all">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                                            <TrendingUp size={20} className="text-primary" />
                                        </div>
                                        <h4 className="text-sm font-bold mb-2 leading-snug text-foreground">{item.title}</h4>
                                        <p className="text-[11px] text-text-body leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="py-24 border-t border-border bg-card" id="about">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-20">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-accent" />
                                <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Our Approach</span>
                            </div>
                            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight text-foreground">
                                What Are Professional Tax Planning Services?
                            </h2>
                            <p className="text-lg text-text-body leading-relaxed mb-8">
                                Tax planning is the proactive process of analyzing your financial situation to minimize tax liability — not just filing a return at year-end, but structuring every decision with tax efficiency in mind.
                            </p>
                            <div className="h-px bg-gradient-to-r from-accent/50 to-transparent mb-8" />
                            <p className="text-text-body leading-relaxed mb-8">
                                Most firms focus only on tax preparation. Proffitt Corner focuses on year-round planning, strategy, and optimization. Integrated personal, business, and retirement planning.
                            </p>
                            <div className="border-l-2 border-accent bg-secondary p-8 rounded-r-xl">
                                <blockquote className="font-display text-xl italic text-foreground mb-4 leading-relaxed">
                                    "Minimizing annual tax liabilities isn't a year-end task. It's a year-round discipline."
                                </blockquote>
                                <cite className="text-xs text-muted uppercase tracking-widest block not-italic">— Core Planning Philosophy</cite>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {[
                                { num: "1", title: "Definition of Tax Planning", desc: "Strategic analysis to legally minimize obligations across all income sources." },
                                { num: "2", title: "Planning vs. Preparation", desc: "Preparation records what happened. Planning shapes what will happen." },
                                { num: "3", title: "Year-Round Strategy", desc: "Real savings come from monitoring decisions as they arise throughout the year." },
                                { num: "4", title: "Proactive Reduction", desc: "Identify opportunities like entity structuring and retirement contributions early." },
                                { num: "5", title: "Wealth Preservation", desc: "Coordinating income, investments, and estate goals into one strategy." }
                            ].map((point, i) => (
                                <div key={i} className="flex gap-6 p-6 rounded-xl border border-transparent hover:border-border hover:bg-secondary transition-all">
                                    <div className="font-display text-2xl font-bold text-primary leading-none">{point.num}</div>
                                    <div>
                                        <h4 className="font-bold mb-2 text-foreground">{point.title}</h4>
                                        <p className="text-sm text-text-body leading-relaxed">{point.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 border-t border-border bg-background" id="services">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-end mb-16">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-accent" />
                                <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">What We Offer</span>
                            </div>
                            <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight text-foreground">
                                Comprehensive Tax Planning Solutions
                            </h2>
                        </div>
                        <p className="text-text-body text-lg leading-relaxed">
                            An integrated approach to tax planning for individuals and businesses — from straightforward household strategies to complex multi-entity structures.
                        </p>
                    </div>

                    <div className="space-y-12">
                        {[
                            {
                                badge: "Advanced",
                                title: "Advanced Tax Planning",
                                desc: "Sophisticated tax strategies for high-income individuals, executives, and complex business structures.",
                                strategies: [
                                    { title: "Income Shifting", desc: "Strategically defer or accelerate income across tax years." },
                                    { title: "Entity Restructuring", desc: "Achieve the most tax-efficient flow of income and distributions." },
                                    { title: "Trust and Estate", desc: "Design frameworks that minimize transfer taxes." },
                                    { title: "Capital Gains", desc: "Harvest losses and structure dispositions to maximize after-tax proceeds." }
                                ],
                                tags: ["High-Income Earners", "Business Owners", "Investors"]
                            },
                            {
                                badge: "Small Business",
                                title: "Business Tax Planning",
                                desc: "Practical, proactive tax strategies to help small and mid-size businesses reduce tax exposure.",
                                strategies: [
                                    { title: "Entity Selection", desc: "Choose the right entity type — LLC, S-Corp, C-Corp." },
                                    { title: "Salary vs Distribution", desc: "Optimal split to minimize self-employment taxes." },
                                    { title: "Deduction Optimization", desc: "Identify every allowable business deduction." },
                                    { title: "Depreciation Planning", desc: "Strategically apply bonus depreciation and Section 179." }
                                ],
                                tags: ["LLCs", "S-Corps", "C-Corps", "Startups"]
                            },
                            {
                                badge: "Individual",
                                title: "Individual Tax Planning",
                                desc: "Personalized tax strategies aligned with your income, investments, and long-term goals.",
                                strategies: [
                                    { title: "Retirement Optimization", desc: "Maximize contributions across all available accounts." },
                                    { title: "Roth Conversions", desc: "Identify optimal years and amounts for conversions." },
                                    { title: "Education Tax Planning", desc: "Maximize child tax credits and 529 strategies." },
                                    { title: "Charitable Giving", desc: "Structure donations through tax-efficient vehicles." }
                                ],
                                tags: ["Professionals", "Families", "Pre-Retirees", "Investors"]
                            }
                        ].map((block, i) => (
                            <div key={i} className="border border-border rounded-3xl overflow-hidden bg-card shadow-lg">
                                <div className="p-10 lg:p-12 border-b border-border bg-secondary">
                                    <div className="flex flex-col lg:flex-row justify-between gap-8">
                                        <div className="max-w-2xl">
                                            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-[10px] font-bold uppercase tracking-widest text-primary mb-6">
                                                {block.badge}
                                            </span>
                                            <h3 className="font-display text-3xl md:text-4xl font-bold mb-6 text-foreground">{block.title}</h3>
                                            <p className="text-text-body leading-relaxed">{block.desc}</p>
                                        </div>
                                        <div className="w-48 h-32 rounded-xl bg-background border border-border flex items-center justify-center text-[10px] text-muted uppercase tracking-widest font-medium">Graphic</div>
                                    </div>
                                </div>
                                <div className="p-10 lg:p-12">
                                    <div className="grid md:grid-cols-2 gap-12">
                                        <div className="space-y-8">
                                            {block.strategies.slice(0, 2).map((s, j) => (
                                                <div key={j} className="flex gap-4">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
                                                    <div>
                                                        <h4 className="font-bold mb-2 text-foreground">{s.title}</h4>
                                                        <p className="text-sm text-text-body leading-relaxed">{s.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="space-y-8">
                                            {block.strategies.slice(2, 4).map((s, j) => (
                                                <div key={j} className="flex gap-4">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
                                                    <div>
                                                        <h4 className="font-bold mb-2 text-foreground">{s.title}</h4>
                                                        <p className="text-sm text-text-body leading-relaxed">{s.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="mt-12 pt-8 border-t border-border flex flex-wrap items-center gap-4">
                                        <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Ideal For:</span>
                                        {block.tags.map((tag, j) => (
                                            <span key={j} className="px-4 py-1.5 rounded-full border border-border text-xs text-text-body font-medium hover:border-accent/40 hover:text-foreground transition-all">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-24 border-t border-border bg-secondary">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-[5fr,7fr] gap-20">
                        <div className="lg:sticky lg:top-32 h-fit">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-accent" />
                                <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Why It Matters</span>
                            </div>
                            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight text-foreground">
                                The Benefits of Year-Round Tax Planning
                            </h2>
                            <p className="text-text-body text-lg mb-10 max-w-sm">
                                Most people only think about taxes in April. Our clients think about them year-round.
                            </p>
                            <div className="w-full h-64 rounded-2xl bg-card border border-border mb-8 flex items-center justify-center text-[10px] text-muted uppercase tracking-widest font-medium">Chart / Visual</div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-card border border-border p-6 rounded-xl">
                                    <div className="font-display text-3xl font-bold text-primary mb-1">10–30%</div>
                                    <div className="text-[10px] text-muted uppercase tracking-widest">Avg. Reduction</div>
                                </div>
                                <div className="bg-card border border-border p-6 rounded-xl">
                                    <div className="font-display text-3xl font-bold text-primary mb-1">Q1–Q4</div>
                                    <div className="text-[10px] text-muted uppercase tracking-widest">Monitoring</div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2 pt-4">
                            {[
                                { step: "01", title: "Reduce Overall Tax Liability", desc: "Legal strategies that lower what you owe today while structuring a more tax-efficient future." },
                                { step: "02", title: "Avoid Surprises at Tax Time", desc: "Proactive projections and quarterly check-ins mean you know your approximate liability well before April." },
                                { step: "03", title: "Improve Cash Flow", desc: "Better timing of income, deductions, and estimated payments frees up capital throughout the year." },
                                { step: "04", title: "Optimize Outcomes", desc: "Aligning strategies produces meaningfully better after-tax returns on the same portfolio." },
                                { step: "05", title: "Stay Compliant", desc: "We monitor every relevant development and adjust your strategy proactively." }
                            ].map((item, i) => (
                                <div key={i} className="group grid grid-cols-[60px,1fr] gap-8 py-10 border-b border-border last:border-0 hover:bg-card rounded-xl px-4 transition-all">
                                    <div className="font-display text-4xl font-light text-accent/40 group-hover:text-accent transition-colors">{item.step}</div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-4 text-foreground">{item.title}</h4>
                                        <p className="text-text-body leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 border-t border-border bg-background" id="process">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-[340px,1fr] gap-20">
                        <div className="lg:sticky lg:top-32 h-fit">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-12 bg-accent" />
                                <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">How We Work</span>
                            </div>
                            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight text-foreground">
                                Our Proven Tax Planning Process
                            </h2>
                            <p className="text-text-body leading-relaxed mb-10">
                                A structured five-step engagement that turns complexity into clarity and measurable savings.
                            </p>
                            <div className="w-full h-48 rounded-2xl bg-secondary border border-border flex items-center justify-center text-[10px] text-muted uppercase tracking-widest font-medium">Process Graphic</div>
                        </div>

                        <div className="space-y-4">
                            {[
                                { num: "1", title: "Discovery", desc: "Every income source and goal that shapes your tax situation.", sub: ["Income review", "Asset analysis", "Goal alignment"] },
                                { num: "2", title: "Tax Projection", desc: "Precise current-year models so you know where you stand.", sub: ["Estimate calculations", "Multi-scenario models"] },
                                { num: "3", title: "Strategy Development", desc: "A personalized, prioritized set of tax-saving strategies.", sub: ["Priority rankings", "Structuring recommendations"] },
                                { num: "4", title: "Implementation", desc: "Moving from plan to action — elections, contributions, moves.", sub: ["Execution guidance", "Investment coordination"] },
                                { num: "5", title: "Monitoring", desc: "Monitoring doesn't stop. Quarterly reviews and law updates.", sub: ["Regular check-ins", "Real-time law adjustments"] }
                            ].map((step, i) => (
                                <div key={i} className="group flex gap-8 p-10 rounded-2xl border border-transparent hover:border-border hover:bg-card transition-all">
                                    <div className="w-12 h-12 rounded-full border border-primary/30 text-primary flex items-center justify-center font-display text-xl font-bold group-hover:bg-accent/10 group-hover:border-accent transition-all flex-shrink-0">
                                        {step.num}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-4 text-foreground">{step.title}</h4>
                                        <p className="text-text-body leading-relaxed mb-6">{step.desc}</p>
                                        <ul className="space-y-3">
                                            {step.sub.map((li, j) => (
                                                <li key={j} className="flex items-center gap-3 text-sm text-muted">
                                                    <div className="w-1 h-1 rounded-full bg-accent" />
                                                    {li}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Bento Grid Who We Serve */}
            <section className="py-24 border-t border-border bg-secondary">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-center gap-3 mb-6 text-center">
                        <div className="h-px w-12 bg-accent" />
                        <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Who We Serve</span>
                        <div className="h-px w-12 bg-accent" />
                    </div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mb-16 leading-tight text-center text-foreground">
                        Tax Planning for Every Stage of Growth
                    </h2>

                    <div className="grid lg:grid-cols-12 gap-4">
                        <div className="lg:col-span-5 border border-border rounded-3xl p-8 bg-card hover:shadow-lg transition-all">
                            <div className="w-full h-24 bg-secondary border border-border rounded-lg mb-6 flex items-center justify-center text-[8px] text-muted">VISUAL</div>
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4 inline-block">Individual</span>
                            <h3 className="text-xl font-bold mb-4 text-foreground">High-Income Individuals</h3>
                            <p className="text-sm text-text-body leading-relaxed">Advanced strategies for executives and professionals navigating complex income and equity compensation.</p>
                        </div>
                        <div className="lg:col-span-7 border border-border rounded-3xl p-8 bg-card hover:shadow-lg transition-all">
                            <div className="w-full h-24 bg-secondary border border-border rounded-lg mb-6 flex items-center justify-center text-[8px] text-muted">VISUAL</div>
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4 inline-block">Business</span>
                            <h3 className="text-xl font-bold mb-4 text-foreground">Small Business Owners</h3>
                            <p className="text-sm text-text-body leading-relaxed">Entity planning and compensation optimization to minimize exposure and free up working capital for reinvestment.</p>
                        </div>
                        <div className="lg:col-span-4 border border-border rounded-3xl p-8 bg-card hover:shadow-lg transition-all">
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4 inline-block">Corporate</span>
                            <h3 className="text-xl font-bold mb-4 text-foreground">Corporations</h3>
                            <p className="text-sm text-text-body leading-relaxed">Multi-entity strategy and restructuring for complex organizational structures.</p>
                        </div>
                        <div className="lg:col-span-4 border border-border rounded-3xl p-8 bg-card hover:shadow-lg transition-all">
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4 inline-block">Self-Employed</span>
                            <h3 className="text-xl font-bold mb-4 text-foreground">Self-Employed</h3>
                            <p className="text-sm text-text-body leading-relaxed">Retirement planning and quarterly estimate management for solo professionals.</p>
                        </div>
                        <div className="lg:col-span-4 border border-border rounded-3xl p-8 bg-card hover:shadow-lg transition-all">
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4 inline-block">Investing</span>
                            <h3 className="text-xl font-bold mb-4 text-foreground">Investors</h3>
                            <p className="text-sm text-text-body leading-relaxed">Capital gains planning and 1031 exchanges for real estate and portfolios.</p>
                        </div>
                        <div className="lg:col-span-12 border border-border rounded-3xl p-8 bg-card flex flex-col md:flex-row gap-8 items-center hover:shadow-lg transition-all">
                            <div className="w-48 h-32 rounded-xl bg-secondary border border-border flex-shrink-0 flex items-center justify-center text-[8px] text-muted">VISUAL</div>
                            <div>
                                <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4 inline-block">Retirement</span>
                                <h3 className="text-2xl font-bold mb-4 text-foreground">Pre-Retirees and Retirees</h3>
                                <p className="text-text-body leading-relaxed">Roth conversions, RMD planning, and distribution sequencing to generate tax-efficient income for life.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Case Studies */}
            <section className="py-24 border-t border-border bg-background">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-px w-12 bg-accent" />
                        <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Real Results</span>
                    </div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mb-16 leading-tight text-foreground">
                        Tax Planning Success Stories
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            { num: "$38,000", title: "Saved Through S-Corp Restructuring", desc: "A sole proprietor was overpaying. After S-Corp restructuring and an optimal split, they saved $38,000 annually.", chip: "Business Owner" },
                            { num: "22%", title: "Reduction in Taxable Income", desc: "A professional with RSUs and W-2 income reduced their taxable income by 22% through proactive year-round planning.", chip: "Professional" }
                        ].map((card, i) => (
                            <div key={i} className="border border-border rounded-3xl p-10 bg-card relative overflow-hidden group hover:shadow-xl transition-all">
                                <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
                                <div className="font-display text-6xl font-bold text-primary mb-8 leading-none">{card.num}</div>
                                <div className="w-12 h-0.5 bg-accent mb-8" />
                                <h3 className="text-2xl font-bold mb-6 text-foreground">{card.title}</h3>
                                <p className="text-text-body leading-relaxed mb-8">{card.desc}</p>
                                <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-xs text-primary font-medium">{card.chip}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 border-t border-border bg-secondary" id="insights">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-primary-mid text-sm font-medium tracking-wider uppercase">Questions</span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 text-foreground">Tax Planning FAQs</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { q: "What is the difference between tax planning and preparation?", a: "Preparation records the past. Planning structures the future. One is compliance; the other is strategy." },
                            { q: "When should tax planning start?", a: "Immediately — ideally at the beginning of the tax year or after a major life event." },
                            { q: "How much can tax planning save?", a: "Savings vary, but clients commonly realize 10–30% reductions in annual tax liability." },
                            { q: "Do small businesses really need tax planning?", a: "Yes. Small businesses often have the most to gain from entity structure and expense strategies." },
                            { q: "Is it only for high-income individuals?", a: "No. Strategies scale to anyone with income, scaling to your specific financial situation." },
                            { q: "How often should I review my strategy?", a: "At minimum, quarterly. We monitor law changes and life events in real-time." }
                        ].map((faq, i) => (
                            <div key={i} className="border border-border rounded-2xl p-8 bg-card hover:shadow-lg transition-all">
                                <div className="flex justify-between gap-6 mb-4">
                                    <h4 className="font-bold leading-snug text-foreground">{faq.q}</h4>
                                    <div className="w-8 h-8 rounded-full border border-accent/30 bg-accent/10 flex items-center justify-center text-primary text-xs flex-shrink-0">?</div>
                                </div>
                                <p className="text-sm text-text-body leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 border-t border-border bg-primary" id="contact">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="max-w-4xl mx-auto"
                    >
                        <motion.span variants={fadeInUp} className="text-accent text-sm font-medium tracking-wider uppercase mb-6 block">Get Started</motion.span>
                        <motion.h2 variants={fadeInUp} className="font-display text-5xl md:text-7xl font-bold mb-8 leading-tight text-white">
                            Start Your Tax Planning Strategy Today
                        </motion.h2>
                        <motion.p variants={fadeInUp} className="text-xl text-white/70 leading-relaxed mb-12 max-w-2xl mx-auto">
                            Reduce taxes. Improve financial clarity. Build long-term wealth — with a dedicated advisor who knows your situation.
                        </motion.p>
                        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="group bg-accent hover:bg-accent-soft text-primary px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:shadow-accent/20 flex items-center justify-center gap-2">
                                <Calendar size={20} />
                                Schedule Your Consultation
                                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="group border border-white/30 hover:border-accent text-white px-8 py-4 rounded-full font-medium text-lg transition-all flex items-center justify-center gap-2">
                                <Phone size={20} />
                                Call Our Team
                            </button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
