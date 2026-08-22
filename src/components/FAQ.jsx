import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';

const faqs = [
    {
        question: "What is the admission procedure at Siddhant Glory School?",
        answer: "Admissions are open for classes Nursery to IX and XI. Parents can obtain the registration form from the school desk or request it online. Admissions are granted based on seat availability, past academic performance, and a basic interaction/screening process."
    },
    {
        question: "Is Siddhant Glory School affiliated with CBSE?",
        answer: "Yes, Siddhant Glory School is co-educational and fully affiliated with the CBSE (Central Board of Secondary Education), New Delhi. We offer academic programs from Nursery up to Class XII."
    },
    {
        question: "Does the school provide hostel or boarding facilities?",
        answer: "Yes! We offer separate, secure, and modern boarding houses for boys and girls from Class VI onwards. The boarding facilities include hygienic dining, recreation lounges, 24/7 security, and supervised evening study hours."
    },
    {
        question: "What streams are offered for Senior Secondary (Classes XI & XII)?",
        answer: "We offer two primary streams at the Senior Secondary level: Science (Medical with PCB and Non-Medical with PCM) and Commerce. Optional subjects include Informatics Practices (IP), Computer Science, Hindi, and Physical Education."
    },
    {
        question: "What sports and co-curricular activities are available?",
        answer: "We emphasize holistic development. Students can participate in basketball, football, cricket, track & field events, martial arts, music, dance, painting, and debate clubs. We host annual sports tournaments and cultural events."
    },
    {
        question: "How does the school ensure student safety and security?",
        answer: "The entire school campus is under 24/7 CCTV surveillance. We have professional security personnel at all entry/exit points, strict visitor gate-pass protocols, fire safety audits, and a dedicated medical room with a visiting nurse."
    }
];

const FAQItem = ({ question, answer, index, isOpen, onClick }) => {
    const numStr = String(index + 1).padStart(2, '0');
    return (
        <motion.div
            layout
            className={`mb-4 rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen 
                    ? 'border-primary/20 bg-linear-to-br from-white to-primary/[0.02] shadow-[0_15px_30px_-5px_rgba(148,28,36,0.05)]' 
                    : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-md'
            }`}
        >
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left p-5 sm:p-6 font-bold text-base sm:text-lg text-gray-900 focus:outline-none group cursor-pointer"
            >
                <div className="flex items-center gap-4 sm:gap-6 grow pr-4">
                    {/* Number Badge */}
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-black text-sm sm:text-base transition-colors duration-300 shrink-0 ${
                        isOpen 
                            ? 'bg-primary text-white shadow-md shadow-primary/20' 
                            : 'bg-gray-100 text-gray-500 group-hover:bg-primary/10 group-hover:text-primary'
                    }`}>
                        {numStr}
                    </div>
                    <span className={`transition-colors duration-300 ${isOpen ? 'text-primary' : 'text-gray-900'}`}>
                        {question}
                    </span>
                </div>
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                    isOpen ? 'border-primary/30 text-primary bg-primary/5' : 'border-gray-200 text-gray-400 group-hover:border-primary/30 group-hover:text-primary'
                }`}>
                    <ChevronDown size={16} className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className="px-5 pb-6 sm:px-6 sm:pb-8 pt-0 pl-5 sm:pl-[72px] pr-5 sm:pr-8 border-t border-gray-50/50">
                            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                                {answer}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="faq" className="py-20 bg-gray-50 overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm uppercase tracking-wider"
                    >
                        <HelpCircle size={16} />
                        Common Queries
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-black text-gray-900 leading-tight"
                    >
                        Frequently Asked <span className="text-primary underline decoration-secondary/30 decoration-8 underline-offset-8">Questions</span>
                    </motion.h2>
                </div>

                {/* FAQ List Accordion */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-1"
                >
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            index={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default FAQ;
