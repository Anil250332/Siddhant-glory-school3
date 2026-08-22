import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Award, Users, BookOpen, Star, GraduationCap, School, Trophy, Microscope } from 'lucide-react';

const heroImages = [
    '/Siddharth-Sxhool.jpg',
    '/images/hero2.png',
    '/images/hero1.jpg',
    '/images/rps_hero2.png',
];

const stats = [
    { icon: GraduationCap, value: 1200, label: 'Students', suffix: '+' },
    { icon: School, value: 60, label: 'Teachers', suffix: '+' },
    { icon: Trophy, value: 25, label: 'Awards', suffix: '+' },
    { icon: Microscope, value: 4, label: 'Wings', suffix: '' },
];

import Counter from './Counter';

const Hero = () => {
    const [currentImage, setCurrentImage] = useState(0);
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % heroImages.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-dark">
            {/* Animated Background Slider with Ken Burns Effect */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentImage}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="absolute inset-0"
                >
                    <motion.div
                        animate={{ scale: [1, 1.1] }}
                        transition={{ duration: 10, ease: "linear" }}
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url('${heroImages[currentImage]}')` }}
                    />
                    {/* Multi-layer Overlay for Better Depth with logo-matching colors */}
                    <div className="absolute inset-0 bg-linear-to-br from-dark/95 via-dark/70 to-primary/50 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-linear-to-t from-dark via-transparent to-black/40" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent" />
                </motion.div>
            </AnimatePresence>

            {/* Main Content */}
            <motion.div
                className="relative h-full pt-24 pb-48 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center min-h-screen z-20"
            >
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Cinematic Text Content */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.2,
                                    delayChildren: 0.3
                                }
                            }
                        }}
                        className="text-white space-y-8"
                    >
                        {/* Badge */}
                        <motion.div
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl relative group overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-linear-to-r from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <span className="relative text-secondary font-black tracking-[0.3em] text-[10px] uppercase">
                                Educating Since 1986
                            </span>
                        </motion.div>

                        {/* Dramatic Heading with Masked Reveal */}
                        <div className="space-y-0">
                            {[
                                { text: "Siddhant Glory", color: "text-white " },
                                { text: "School", color: "text-secondary" },
                                { text: "Gwalior", color: "text-white" }
                            ].map((item, i) => (
                                <div key={i} className="overflow-hidden">
                                    <motion.h1
                                        variants={{
                                            hidden: { y: "110%", opacity: 0 },
                                            visible: {
                                                y: 0,
                                                opacity: 1,
                                                transition: {
                                                    duration: 1,
                                                    ease: [0.23, 1, 0.32, 1],
                                                    delay: 0.1 * i
                                                }
                                            }
                                        }}
                                        className={`text-6xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-tighter ${item.color} drop-shadow-2xl`}
                                    >
                                        {item.text}
                                    </motion.h1>
                                </div>
                            ))}
                        </div>

                        {/* Description with Preserved Vertical Rhythm */}
                        <motion.p
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            className="text-sm md:text-base text-white/80 leading-relaxed max-w-xl font-medium border-l-4 border-secondary/40 pl-6 backdrop-blur-sm bg-black/5 py-4 rounded-r-2xl"
                        >
                            Siddhant Glory School, Gwalior is a premier CBSE-affiliated co-educational Day & Boarding school. Dedicated to academic excellence and holistic growth, we nurture global-minded citizens with traditional values.
                        </motion.p>

                        {/* Elevated CTA Buttons */}
                        <motion.div
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            className="flex flex-col sm:flex-row gap-6 items-center"
                        >
                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(148, 28, 36, 0.4)" }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-10 py-5 bg-primary overflow-hidden text-white font-black rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500"
                            >
                                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                <span className="relative flex items-center gap-3">
                                    LEARN MORE
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setIsVideoModalOpen(true)}
                                className="group flex items-center gap-4 text-white font-black tracking-widest text-xs hover:text-secondary transition-colors"
                            >
                                <div className="relative">
                                    <div className="absolute inset-0 bg-secondary/20 rounded-full scale-150 animate-ping group-hover:bg-secondary/40" />
                                    <div className="relative w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center group-hover:bg-secondary group-hover:text-dark transition-all duration-500">
                                        <Play size={20} fill="currentColor" className="ml-1" />
                                    </div>
                                </div>
                                WATCH VIDEO
                            </motion.button>
                        </motion.div>
                    </motion.div>

                    {/* Right Column - Stats Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="group flex justify-around items-center md:flex-col p-5 sm:p-7 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 hover:border-secondary/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
                            >
                                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl bg-secondary/20 flex items-center justify-center mb-4 text-secondary group-hover:bg-secondary/30 transition-colors shadow-lg">
                                    <stat.icon className="w-5 h-5 sm:w-7 sm:h-7" />
                                </div>
                                <div className="text-2xl sm:text-4xl font-bold text-white mb-1 tracking-tighter">
                                    <Counter value={stat.value} suffix={stat.suffix} />
                                </div>
                                <div className="text-[10px] sm:text-xs text-white/60 font-black uppercase tracking-[0.2em]">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>

            {/* Static Wavy Bottom - Pure White Foreground */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0 z-20">
                <svg
                    className="relative block w-full h-[120px] md:h-[180px]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                >
                    {/* Background Layer 1 - Navy Overlay */}
                    <path
                        d="M0,40 C150,80 350,20 600,50 C850,80 1050,20 1200,50 L1200,120 L0,120 Z"
                        fill="#2d366a"
                        opacity="0.3"
                    />

                    {/* Foreground Layer 3 - Pure White matching background of next section */}
                    <path
                        d="M0,80 C150,120 350,60 600,90 C850,120 1050,60 1200,90 L1200,120 L0,120 Z"
                        fill="#FFFFFF"
                    />
                </svg>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {isVideoModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                        onClick={() => setIsVideoModalOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="relative w-full max-w-4xl aspect-video bg-dark rounded-2xl overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="absolute inset-0 flex items-center justify-center text-white font-bold">
                                SIDDHANT GLORY SCHOOL - VIRTUAL TOUR
                            </div>
                            <button
                                onClick={() => setIsVideoModalOpen(false)}
                                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white"
                            >
                                ×
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Hero;