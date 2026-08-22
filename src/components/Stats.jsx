import { motion } from 'framer-motion';
import Counter from './Counter';

const stats = [
    { value: 1200, label: "Students", suffix: "+" },
    { value: 60, label: "Teachers", suffix: "+" },
    { value: 25, label: "Awards", suffix: "+" },
    { value: 4, label: "Wings", suffix: "" },
];

const Stats = () => {
    return (
        <div className="bg-dark py-16 text-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 p-10 opacity-10">
                <div className="w-64 h-64 rounded-full border-8 border-secondary" />
            </div>
            <div className="absolute bottom-0 left-0 p-10 opacity-10">
                <div className="w-48 h-48 rounded-full bg-secondary" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="group p-10 rounded-[2.5rem] bg-white/10 backdrop-blur-xl border border-white/20 hover:border-secondary/50 transition-all duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] text-center"
                        >
                            <h3 className="text-5xl md:text-6xl font-black text-secondary mb-4 tracking-tighter">
                                <Counter value={stat.value} suffix={stat.suffix} />
                            </h3>
                            <p className="text-white/70 font-black tracking-[.2em] uppercase text-xs">
                                {stat.label}
                            </p>
                            <div className="mt-6 w-12 h-1 bg-secondary/20 mx-auto rounded-full group-hover:w-20 group-hover:bg-secondary/50 transition-all duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Stats;
