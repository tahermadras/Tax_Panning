import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Phone,
    Menu,
    X,
    MapPin,
    Mail
} from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    const navLinks = [
        { name: 'Services', href: '/services', isInternal: true },
        { name: 'About', href: isHome ? '#about' : '/#about', isInternal: false },
        { name: 'Process', href: isHome ? '#process' : '/#process', isInternal: false },
        { name: 'Insights', href: isHome ? '#insights' : '/#insights', isInternal: false },
        { name: 'Contact', href: isHome ? '#contact' : '/#contact', isInternal: false },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
            {/* Navigation — Dark green header */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-xl border-b border-primary-mid/30">
                <div className="max-w-7xl mx-auto px-6 py-3">
                    <div className="flex items-center justify-between">
                        <Link to="/" className="flex items-center">
                            <img src="/logo.png" alt="The Proffitt Corner Advisors" className="h-12" />
                        </Link>

                        <div className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                link.isInternal ? (
                                    <Link
                                        key={link.name}
                                        to={link.href}
                                        className="text-white/80 hover:text-accent transition-colors text-sm font-medium"
                                    >
                                        {link.name}
                                    </Link>
                                ) : (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="text-white/80 hover:text-accent transition-colors text-sm font-medium"
                                    >
                                        {link.name}
                                    </a>
                                )
                            ))}
                        </div>

                        <div className="hidden lg:flex items-center gap-4">
                            <button className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm">
                                <Phone size={16} />
                                <span>Speak with an Advisor</span>
                            </button>
                            <button className="bg-accent hover:bg-accent-soft text-primary px-6 py-2.5 rounded-full font-semibold text-sm transition-all hover:shadow-lg hover:shadow-accent/20">
                                Schedule a Consultation
                            </button>
                        </div>

                        <button
                            className="lg:hidden text-white"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-primary border-t border-primary-mid/30"
                        >
                            <div className="px-6 py-6 flex flex-col gap-4">
                                {navLinks.map((link) => (
                                    link.isInternal ? (
                                        <Link
                                            key={link.name}
                                            to={link.href}
                                            className="text-white/90 py-2 text-sm font-medium"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    ) : (
                                        <a
                                            key={link.name}
                                            href={link.href}
                                            className="text-white/90 py-2 text-sm font-medium"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            {link.name}
                                        </a>
                                    )
                                ))}
                                <button className="bg-accent text-primary px-6 py-3 rounded-full font-semibold text-sm mt-4">
                                    Schedule a Consultation
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            <main>
                {children}
            </main>

            {/* Footer — Dark green */}
            <footer className="bg-primary py-16 mt-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        <div className="md:col-span-2">
                            <div className="mb-6">
                                <img src="/logo.png" alt="The Proffitt Corner Advisors" className="h-14" />
                            </div>
                            <p className="text-white/60 mb-6 max-w-md text-sm leading-relaxed">
                                Expert tax planning, business advisory, fractional CFO, and crypto tax services for individuals and companies across the United States.
                            </p>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-white/60 text-sm">
                                    <MapPin size={16} className="text-accent" />
                                    <span>123 Financial District, Suite 500, New York, NY 10004</span>
                                </div>
                                <div className="flex items-center gap-3 text-white/60 text-sm">
                                    <Phone size={16} className="text-accent" />
                                    <span>(555) 123-4567</span>
                                </div>
                                <div className="flex items-center gap-3 text-white/60 text-sm">
                                    <Mail size={16} className="text-accent" />
                                    <span>info@proffittcorner.com</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4 text-white text-sm">Services</h4>
                            <ul className="space-y-3 text-white/60 text-sm">
                                <li><Link to="/services" className="hover:text-accent transition-colors">Advanced Tax Planning</Link></li>
                                <li><Link to="/services" className="hover:text-accent transition-colors">Business Tax Planning</Link></li>
                                <li><Link to="/services" className="hover:text-accent transition-colors">Individual Tax Planning</Link></li>
                                <li><a href="#" className="hover:text-accent transition-colors">Fractional CFO Services</a></li>
                                <li><a href="#" className="hover:text-accent transition-colors">Crypto Tax Services</a></li>
                                <li><a href="#" className="hover:text-accent transition-colors">Entity Advisory</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4 text-white text-sm">Company</h4>
                            <ul className="space-y-3 text-white/60 text-sm">
                                <li><a href={isHome ? '#about' : '/#about'} className="hover:text-accent transition-colors">About Us</a></li>
                                <li><a href={isHome ? '#process' : '/#process'} className="hover:text-accent transition-colors">Our Process</a></li>
                                <li><a href={isHome ? '#insights' : '/#insights'} className="hover:text-accent transition-colors">Insights</a></li>
                                <li><a href={isHome ? '#contact' : '/#contact'} className="hover:text-accent transition-colors">Contact</a></li>
                                <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-white/40 text-sm">
                            © 2026 Proffitt Corner. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-white/40 text-sm">
                            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
