import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';

const CourseImageSlider = ({ images }) => {
    const [index, setIndex] = React.useState(0);

    React.useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <div className="relative w-full h-52 sm:h-64 md:h-80 rounded-2xl overflow-hidden mb-5 sm:mb-6 group/slider bg-gray-900">
            <AnimatePresence>
                <motion.img
                    key={index}
                    src={images[index]}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </AnimatePresence>
            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {images.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-all ${index === i ? "bg-white w-4" : "bg-white/80"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

const courses = [
    {
        title: "Primary Education",
        level: "Classes Nursery to V",
        duration: "Full-Time CBSE Curriculum",
        description: "A nurturing and child-centric primary curriculum focused on building strong foundational skills in reading, writing, mathematics, sciences, and primary languages, alongside art and physical activities.",
        images: [
            "./images/sgs_primary1.png",
            "./images/sgs_hero2.png"
        ]
    },
    {
        title: "Middle School Wing",
        level: "Classes VI to VIII",
        duration: "Full-Time CBSE Curriculum",
        description: "Designed to bridge foundational skills with analytical thinking, introducing physics, chemistry, biology, computer applications, and secondary languages.",
        images: [
            "./images/sgs_middle1.png",
            "./images/sgs_about.png"
        ]
    },
    {
        title: "Secondary Education",
        level: "Classes IX to X",
        duration: "CBSE Board Syllabus",
        description: "Focuses on rigorous board examination preparation, advanced laboratory work, creative projects, and critical analysis to pave the way for academic excellence.",
        images: [
            "./images/sgs_secondary1.png",
            "./images/sgs_about.png"
        ]
    },
    {
        title: "Senior Secondary - Science",
        level: "Classes XI & XII (PCB / PCM)",
        duration: "CBSE Senior School Certificate",
        description: "A specialized stream offering physics, chemistry, mathematics, biology, and informatics practices, supported by state-of-the-art laboratory experiments and competitive entrance exam prep.",
        images: [
            "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop",
            "./images/sgs_about.png"
        ]
    },
    
];

const Courses = () => {
    return (
        <section id="courses" className="py-16 sm:py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 sm:mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-xs sm:text-sm uppercase tracking-wider"
                    >
                        <GraduationCap size={16} />
                        Future-Ready Programs
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight"
                    >
                        Courses <span className="text-primary underline decoration-secondary/30 decoration-4 sm:decoration-8 underline-offset-4 sm:underline-offset-8">Offered</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg"
                    >
                        Empowering students with industry-standard skills and job-oriented training certifications.
                    </motion.p>
                </div>

                {/* Course Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-14">
                    {courses.map((course, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-100 hover:border-primary/20 hover:bg-white hover:shadow-2xl transition-all duration-500 group relative flex flex-col h-full"
                        >
                            {/* Image Slider */}
                            <CourseImageSlider images={course.images} />

                            {/* Course Metadata */}
                            <div className="flex justify-between items-start mb-6">
                                <div className="text-left">
                                    <div className="text-[10px] font-black text-secondary uppercase tracking-widest">{course.level}</div>
                                    <div className="flex items-center gap-1 text-gray-400 text-[10px] font-bold mt-1">
                                        <Clock size={10} />
                                        {course.duration}
                                    </div>
                                </div>
                            </div>

                            {/* Title & Description */}
                            <div className="space-y-4 grow">
                                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                                    {course.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {course.description}
                                </p>
                            </div>

                            {/* Decorative Background Element */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-primary/5 to-transparent rounded-bl-[100px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                    ))}
                </div>

                {/* Footer Note */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center p-8 bg-dark rounded-2xl text-white/80 font-medium"
                >
                    <p>All academic wings are led by <span className="text-secondary font-bold underline">Experienced CBSE Educators</span> committed to high standards of pedagogy and child development.</p>
                </motion.div>
            </div>
        </section>
    );
};

export default Courses;
