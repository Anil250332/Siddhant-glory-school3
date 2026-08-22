import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Settings, Scissors, Cpu, School, MapPin } from 'lucide-react';

const Institutions = () => {
    const publicSchool = [
        {
            title: "Siddhant Glory Pre-Primary Wing",
            estd: "1986",
            details: "Playgroup, Nursery, LKG, UKG. For children aged 3 years and above. Interactive and activity-based learning.",
            icon: School
        },
        {
            title: "Siddhant Glory Primary Wing",
            estd: "1986",
            details: "CBSE Curriculum. Classes 1st to 5th. Strong foundations in languages, mathematics, and primary science.",
            icon: BookOpen
        },
        {
            title: "Siddhant Glory Middle School Wing",
            estd: "1988",
            details: "CBSE Curriculum. Classes 6th to 8th. Introducing sciences, computer studies, sports, and languages.",
            icon: GraduationCap
        },
        {
            title: "Siddhant Glory High School Wing",
            estd: "1990",
            details: "CBSE Curriculum. Classes 9th to 10th. Rigorous study, active lab work, and preparation for high school boards.",
            icon: School
        }
    ];

    const itiColleges = [
        {
            name: "Senior Secondary Wing (Science Stream)",
            estd: "1992",
            location: "Main Block Campus, Ghosipura",
            courses: [
                { name: "Medical (PCB with English, Physical Ed / Hindi / IP)", duration: "2 years", eligibility: "Class 10th CBSE / State Board Pass" },
                { name: "Non-Medical (PCM with Computer Science / PE / IP)", duration: "2 years", eligibility: "Class 10th CBSE / State Board Pass" }
            ]
        },
        {
            name: "Senior Secondary Wing (Commerce Stream)",
            estd: "1992",
            location: "Main Block Campus, Ghosipura",
            courses: [
                { name: "Commerce (Accountancy, BST, Economics, Maths)", duration: "2 years", eligibility: "Class 10th CBSE / State Board Pass" },
                { name: "Commerce (Accountancy, BST, Economics, IP / PE)", duration: "2 years", eligibility: "Class 10th CBSE / State Board Pass" }
            ]
        }
    ];

    return (
        <section id="institutions" className="py-16 sm:py-24 lg:py-32 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 sm:mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-xs sm:text-sm uppercase tracking-wider"
                    >
                        <School size={16} />
                        Our Educational Wings
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight px-2"
                    >
                        Excellence Across <span className="text-primary underline decoration-secondary/30 decoration-4 sm:decoration-8 underline-offset-4 sm:underline-offset-8">All Levels</span>
                    </motion.h2>
                </div>

                {/* Public School Section */}
                <div className="mb-20 sm:mb-24">
                    <div className="flex items-center gap-4 mb-8 sm:mb-10">
                        <div className="h-px bg-gray-200 grow" />
                        <h3 className="text-xl sm:text-2xl font-bold text-dark text-center sm:text-left px-2">Siddhant Glory School Wings</h3>
                        <div className="h-px bg-gray-200 grow" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
                        {publicSchool.map((school, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-50/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 group flex flex-col h-full"
                            >
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-50 rounded-xl sm:rounded-2xl flex items-center justify-center mb-6 sm:mb-8 group-hover:bg-primary/5 transition-all duration-500">
                                    <school.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary/80 group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="mb-3 sm:mb-4">
                                    <span className="text-[9px] sm:text-[10px] font-black text-secondary uppercase tracking-[0.2em] bg-secondary/10 px-2.5 py-1 rounded-full">
                                        ESTD. {school.estd}
                                    </span>
                                </div>
                                <h4 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight group-hover:text-primary transition-colors">{school.title}</h4>
                                <p className="text-gray-500 text-sm leading-relaxed grow font-medium">{school.details}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ITI Section */}
                <div className="space-y-12 sm:space-y-16">
                    <div className="flex items-center gap-4 mb-8 sm:mb-10">
                        <div className="h-px bg-gray-200 grow" />
                        <h3 className="text-xl sm:text-2xl font-bold text-dark text-center sm:text-left px-2">Senior Secondary Stream Programs</h3>
                        <div className="h-px bg-gray-200 grow" />
                    </div>

                    {itiColleges.map((college, cIndex) => (
                        <motion.div
                            key={cIndex}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
                        >
                            <div className="bg-dark p-6 sm:p-8 md:p-10 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                <div>
                                    <div className="flex flex-wrap items-center gap-3 mb-3">
                                        <h4 className="text-xl sm:text-2xl md:text-3xl font-bold">{college.name}</h4>
                                        <span className="bg-secondary text-dark text-[10px] sm:text-xs font-bold px-2 py-0.5 sm:py-1 rounded">ESTD. {college.estd}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-white/70">
                                        <MapPin size={14} className="text-secondary shrink-0" />
                                        <span className="text-xs sm:text-sm md:text-base font-medium">{college.location}</span>
                                    </div>
                                </div>
                                <Settings className="w-10 h-10 sm:w-12 sm:h-12 text-secondary/30 hidden lg:block" />
                            </div>

                            <div className="p-0.5 sm:p-1 md:p-2">
                                <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-gray-100 bg-gray-50/30">
                                    <table className="w-full text-left border-collapse min-w-[500px] sm:min-w-[600px]">
                                        <thead>
                                            <tr className="bg-gray-100/50">
                                                <th className="py-4 px-4 sm:py-5 sm:px-8 text-[10px] sm:text-xs font-black text-dark uppercase tracking-[0.2em] border-b border-gray-200">Streams & Subject Groups</th>
                                                <th className="py-4 px-4 sm:py-5 sm:px-8 text-[10px] sm:text-xs font-black text-dark uppercase tracking-[0.2em] border-b border-gray-200">Duration</th>
                                                <th className="py-4 px-4 sm:py-5 sm:px-8 text-[10px] sm:text-xs font-black text-dark uppercase tracking-[0.2em] border-b border-gray-200">Eligibility</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 bg-white">
                                            {college.courses.map((course, index) => (
                                                <tr key={index} className="group hover:bg-primary/5 transition-all duration-300">
                                                    <td className="py-4 px-4 sm:py-6 sm:px-8">
                                                        <div className="flex items-center gap-3 sm:gap-4">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary group-hover:scale-150 transition-all duration-300 shrink-0" />
                                                            <span className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-primary transition-colors">
                                                                {course.name}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-4 sm:py-6 sm:px-8">
                                                        <div className="inline-flex items-center gap-2 text-gray-600 font-bold text-xs sm:text-sm whitespace-nowrap">
                                                            <div className="w-1 h-3.5 sm:h-4 bg-secondary/30 rounded-full" />
                                                            {course.duration}
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-4 sm:py-6 sm:px-8 text-right sm:text-left">
                                                        <span className="inline-block bg-gray-50 text-gray-500 text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-gray-100 group-hover:border-primary/20 group-hover:bg-white transition-all whitespace-nowrap">
                                                            {course.eligibility}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {/* Vocational Center */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-linear-to-r from-primary to-primary/90 p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl text-white relative overflow-hidden group shadow-xl sm:shadow-2xl"
                    >
                        <div className="relative z-10">
                            <h4 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">3. Siddhant Glory Sports & Co-Curricular Academy</h4>
                            <p className="text-white/90 text-base sm:text-lg max-w-2xl leading-relaxed">
                                Advanced sports coaching, music, arts, and digital learning. Dedicated to developing active, creative, and well-rounded personalities in Gwalior.
                            </p>
                        </div>
                        <Cpu className="absolute -right-6 -bottom-6 sm:-right-10 sm:-bottom-10 w-32 h-32 sm:w-48 sm:h-48 text-white/10 group-hover:rotate-12 transition-transform duration-700 pointer-events-none" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Institutions;
