import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { title: 'Home', href: '#' },
        { title: 'About Us', href: '#about' },
        { title: 'Campus', href: '#campus' },
        { title: 'FAQ', href: '#faq' },
        { title: 'Gallery', href: '#gallery' },
        
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed w-full z-[100] transition-all duration-300 ${scrolled || isOpen
                ? 'bg-dark shadow-lg py-3'
                : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="shrink-0 flex items-center gap-3">
                        <img
                            src="/siddhant-logo.jpg"
                            alt="Siddhant Glory School Logo"
                            className="w-12 h-12 rounded-full object-cover drop-shadow-md hover:scale-105 transition-transform duration-300"
                        />
                        <div className="font-bold text-xl tracking-tight text-white">
                            Siddhant Glory School
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.title}
                                href={link.href}
                                className="text-sm font-medium transition-colors hover:text-secondary text-white/90"
                            >
                                {link.title}
                            </a>
                        ))}
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-primary hover:bg-[#7a171d] text-white px-5 py-2 rounded-full font-semibold shadow-md flex items-center gap-2 transition-all cursor-pointer"
                        >
                            <Phone size={18} />
                            Contact
                        </motion.a>
                    </div>

                    {/* Mobile Button */}
                    <div className="md:hidden flex items-center z-[110]">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 focus:outline-none"
                            aria-label="Toggle Menu"
                        >
                            <motion.span
                                animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                                className="w-6 h-0.5 bg-white rounded-full block transition-transform duration-300"
                            />
                            <motion.span
                                animate={isOpen ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
                                className="w-6 h-0.5 bg-white rounded-full block transition-all duration-300"
                            />
                            <motion.span
                                animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                                className="w-6 h-0.5 bg-white rounded-full block transition-transform duration-300"
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Modern Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[90] md:hidden bg-dark flex flex-col pt-24 px-8 h-screen"
                    >
                        {/* Decorative Background Elements */}
                        <div className="absolute top-1/4 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
                        <div className="absolute bottom-1/4 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

                        <div className="flex flex-col space-y-6 relative z-10">
                            <motion.div
                                initial="closed"
                                animate="open"
                                variants={{
                                    open: {
                                        transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                                    },
                                    closed: {
                                        transition: { staggerChildren: 0.05, staggerDirection: -1 }
                                    }
                                }}
                            >
                                {navLinks.map((link, idx) => (
                                    <motion.div
                                        key={link.title}
                                        variants={{
                                            open: { opacity: 1, y: 0, x: 0 },
                                            closed: { opacity: 0, y: 20, x: -10 }
                                        }}
                                    >
                                        <a
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className="group block py-3 border-b border-white/5"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex flex-col">
                                                    <span className="text-3xl font-black text-white group-hover:text-primary transition-colors">
                                                        {link.title}
                                                    </span>
                                                    <span className="text-[10px] text-white/30 uppercase tracking-[0.3em] mt-1">
                                                        0{idx + 1} // Discover More
                                                    </span>
                                                </div>
                                                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-45">
                                                    →
                                                </div>
                                            </div>
                                        </a>
                                    </motion.div>
                                ))}

                                <motion.div
                                    variants={{
                                        open: { opacity: 1, y: 0 },
                                        closed: { opacity: 0, y: 20 }
                                    }}
                                    className="pt-10"
                                >
                                    <a
                                        href="#contact"
                                        onClick={() => setIsOpen(false)}
                                        className="w-full bg-linear-to-r from-primary to-[#7a171d] text-white py-4 rounded-2xl font-black text-lg shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-transform"
                                    >
                                        <Phone size={24} />
                                        Contact Us
                                    </a>
                                </motion.div>
                            </motion.div>
                        </div>

                        {/* Menu Footer */}
                        <div className="mt-auto pb-12 relative z-10">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-px bg-white/10 grow" />
                                <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Connect</span>
                                <div className="h-px bg-white/10 grow" />
                            </div>
                            <div className="flex justify-center gap-8 text-white/40">
                                <span className="hover:text-primary transition-colors">Instagram</span>
                                <span className="hover:text-secondary transition-colors">Facebook</span>
                                <span className="hover:text-primary transition-colors">YouTube</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
