import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const educationData = [
    {
        institution: 'Karnataka University',
        degree: 'BCA (Bachelor of Computer Applications)',
        period: '2022 - 2025',
        result: 'CGPA: 8.7',
        description: 'Current Education'
    },
    {
        institution: 'Sukruti PU Science',
        degree: 'Science [PCMB]',
        period: '2020 - 2022',
        result: 'Result: 63%',
    },
    {
        institution: 'Sukruti Public School',
        degree: 'High School',
        period: '2010 - 2020',
        result: 'Result: 84.32%',
    }
];

const Education = () => {
    return (
        <section id="experience" className="py-20 bg-secondary relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-0"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">Education Journey</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    {educationData.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative pl-8 pb-12 border-l-2 border-gray-700 last:border-l-0 last:pb-0"
                        >
                            <div className="absolute -left-[11px] top-0 w-6 h-6 bg-secondary border-2 border-accent rounded-full flex items-center justify-center">
                                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                            </div>

                            <div className="glass p-6 rounded-lg hover:bg-slate-800/50 transition-colors">
                                <div className="flex flex-col md:flex-row justify-between mb-2">
                                    <h3 className="text-xl font-bold text-white flex items-center">
                                        <FaGraduationCap className="mr-2 text-accent" />
                                        {item.institution}
                                    </h3>
                                    <span className="text-sm font-mono text-accent-glow bg-accent/10 px-3 py-1 rounded-full w-fit mt-2 md:mt-0">
                                        {item.period}
                                    </span>
                                </div>
                                <div className="text-lg text-gray-300 font-medium mb-2">{item.degree}</div>
                                <div className="text-gray-400 text-sm">
                                    {item.result}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
