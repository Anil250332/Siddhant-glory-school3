import React from 'react';
import { motion } from 'framer-motion';
import { Image } from 'lucide-react';

const images = [
    "./images/rising_building_real.jpg",
    "./images/hero2.png",
    "./images/hero1.jpg",
    "./images/rps_about.png",
    "./images/rps_primary1.png",
    "./images/rps_middle1.png",
    "./images/rps_secondary1.png",
    "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?q=80&w=800&auto=format&fit=crop"
];

const GalleryLoop = () => {
    return (
        <section id="gallery" className="py-20 bg-white overflow-hidden">
            <div className="text-center mb-16 space-y-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm uppercase tracking-wider"
                >
                    <Image size={16} />
                    Visual Journey
                </motion.div>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-black text-gray-900 leading-tight"
                >
                    Campus <span className="text-primary underline decoration-secondary/30 decoration-8 underline-offset-8">Life</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-600 max-w-2xl mx-auto text-lg"
                >
                    A glimpse into our vibrant community and state-of-the-art facilities.
                </motion.p>
            </div>

            <div className="flex overflow-hidden relative">


                <motion.div
                    className="flex gap-6 px-6"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        duration: 30,
                        ease: "linear"
                    }}
                    style={{ width: "fit-content" }}
                >
                    {[...images, ...images].map((src, index) => (
                        <div
                            key={index}
                            className="relative w-80 h-60 shrink-0 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
                        >
                            <img
                                src={src}
                                alt={`Gallery ${index}`}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default GalleryLoop;
