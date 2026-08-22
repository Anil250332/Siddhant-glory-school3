import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';

const Welcome = () => {
    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Left Column - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2 space-y-8"
                    >
                        <div className="space-y-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, duration: 0.5 }}
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm uppercase tracking-wider"
                            >
                                <BookOpen size={16} />
                                Welcome to our School
                            </motion.div>
                            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                                A Passion for <span className="text-primary underline decoration-secondary/30 decoration-4 underline-offset-8">Learning</span>
                            </h2>
                        </div>

                        <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                            <p>
                                From the start, Siddhant Glory School has been a staunch advocate for quality schooling, ensuring every student has access to an environment that fosters intellectual curiosity and personal growth.
                            </p>
                            <p>
                                We at Siddhant Glory School feel there is nothing better than the curiosity and enthusiasm that each new year of students brings to their academic journey.
                            </p>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group px-8 py-4 bg-dark text-white font-bold rounded-full flex items-center justify-center gap-3 transition-all duration-300 shadow-xl hover:shadow-primary/20"
                        >
                            Learn More
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    </motion.div>

                    {/* Right Column - Visual Element */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="/Siddharth-Sxhool.jpg"
                                alt="Students learning"
                                className="w-full h-full object-cover aspect-[3/2] hover:scale-105 transition-transform duration-700"
                            />
                            {/* Decorative Overlay */}
                            <div className="absolute inset-0 bg-linear-to-t from-dark/60 via-transparent to-transparent pointer-events-none" />
                        </div>

                        {/* Floating Experience Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                            className="absolute -bottom-10 -left-10 bg-secondary p-8 rounded-2xl shadow-2xl hidden md:block"
                        >
                            <div className="text-dark font-black text-4xl mb-1">40+</div>
                            <div className="text-dark/80 font-bold text-sm uppercase tracking-widest leading-none">
                                Years of <br /> Excellence
                            </div>
                        </motion.div>

                        {/* Background Decoration */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
                        <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-secondary/10 rounded-full blur-3xl -z-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Welcome;
