import React from 'react';
import { motion } from 'framer-motion';
import { Users, Mail, Linkedin, GraduationCap } from 'lucide-react';

const teachers = [
    {
        name: "Dr. Sandeep Pathak",
        role: "Principal",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
        category: "Administration"
    },
    {
        name: "Mrs. Kavita Bhadauria",
        role: "PGT Chemistry",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
        category: "Faculty"
    },
    {
        name: "Mr. Rajeev Mishra",
        role: "PGT Physics",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
        category: "Faculty"
    },
    {
        name: "Mr. Anand Sharma",
        role: "PGT Mathematics",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
        category: "Faculty"
    },
 
    {
        name: "Mr. Devendra Singh",
        role: "Sports Director",
        image: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=400&auto=format&fit=crop",
        category: "Staff"
    },
    {
        name: "Mrs. Meenakshi Dixit",
        role: "Primary Coordinator",
        image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=400&auto=format&fit=crop",
        category: "Administration"
    },
    {
        name: "Mr. Sunil Verma",
        role: "Librarian",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
        category: "Staff"
    },
    {
        name: "Mrs. Ritu Sen",
        role: "Art & Music Teacher",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
        category: "Staff"
    }
];

const Teachers = () => {
    return (
        <section id="teachers" className="py-16 sm:py-24 lg:py-32 bg-white relative overflow-hidden">
            {/* Background Aesthetics */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-gray-50/50 to-transparent pointer-events-none" />
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-20 gap-6 sm:gap-8">
                    <div className="space-y-4 sm:space-y-6 max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-xs sm:text-sm uppercase tracking-wider"
                        >
                            <Users size={16} />
                            Academic Leadership
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight"
                        >
                            Meet Our <span className="text-primary underline decoration-secondary/30 decoration-4 sm:decoration-8 underline-offset-4 sm:underline-offset-8">Expert Team</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="text-gray-500 font-medium text-base sm:text-lg md:text-xl max-w-md leading-relaxed border-l-2 sm:border-l-4 border-secondary/20 pl-4 sm:pl-6"
                    >
                        Our educators combine deep academic knowledge with a passion for student success.
                    </motion.p>
                </div>

                {/* Teachers Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-8 gap-y-10 sm:gap-y-16">
                    {teachers.map((teacher, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.8 }}
                            className="group"
                        >
                            <div className="relative mb-6 sm:mb-8">
                                {/* The Frame */}
                                <div className="aspect-3/4 rounded-2xl sm:rounded-[2.5rem] overflow-hidden bg-gray-100 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.05)] sm:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] group-hover:shadow-[0_40px_80px_-20px_rgba(148,28,36,0.2)] transition-all duration-700">
                                    <img
                                        src={teacher.image || './images/t1.png'}
                                        alt={teacher.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                                    />

                                    {/* Glass Overlay on Hover */}
                                    <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                                    {/* Action Buttons */}
                                    <div className="absolute inset-0 flex items-center justify-center gap-2 sm:gap-4 translate-y-6 sm:translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                        <button className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all duration-300">
                                            <Mail size={16} className="sm:w-5 sm:h-5" />
                                        </button>
                                        <button className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-secondary transition-all duration-300">
                                            <Linkedin size={16} className="sm:w-5 sm:h-5" />
                                        </button>
                                    </div>
                                </div>

                                {/* Floating Badge */}
                                <div className="absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 sm:px-6 sm:py-2 bg-white rounded-full shadow-lg sm:shadow-xl border border-gray-50 flex items-center gap-1.5 sm:gap-2 z-20 whitespace-nowrap group-hover:-translate-y-1.5 sm:group-hover:-translate-y-2 transition-all duration-500">
                                    <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${teacher.category === 'Administration' ? 'bg-secondary' : 'bg-primary'}`} />
                                    <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-gray-900">{teacher.category}</span>
                                </div>
                            </div>

                            <div className="text-center space-y-2 sm:space-y-3 pt-1 sm:pt-2">
                                <h3 className="text-base sm:text-lg lg:text-2xl font-black text-gray-900 leading-tight group-hover:text-primary transition-colors duration-300 line-clamp-2">
                                    {teacher.name}
                                </h3>
                                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2 py-0.5 sm:px-3 sm:py-1 rounded-lg bg-gray-50 text-[8px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    <GraduationCap size={12} className="text-secondary sm:w-[14px] sm:h-[14px]" />
                                    {teacher.role}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Teachers;
