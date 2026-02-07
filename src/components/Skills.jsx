import { motion } from 'framer-motion';
import { FaPython, FaHtml5, FaCss3Alt, FaPhp, FaDatabase, FaLinux } from 'react-icons/fa';

const skills = [
    { name: 'Python', level: 85, icon: <FaPython className="text-blue-400" /> },
    { name: 'HTML', level: 90, icon: <FaHtml5 className="text-orange-500" /> },
    { name: 'CSS', level: 85, icon: <FaCss3Alt className="text-blue-500" /> },
    { name: 'PHP', level: 75, icon: <FaPhp className="text-indigo-400" /> },
    { name: 'MySQL', level: 80, icon: <FaDatabase className="text-yellow-500" /> },
    { name: 'Linux', level: 70, icon: <FaLinux className="text-white" /> },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-primary">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-center mb-16"
                >
                    My Skills
                    <div className="w-16 h-1 bg-accent mx-auto mt-2 rounded-full"></div>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="glass p-6 rounded-xl hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:-translate-y-2 group"
                        >
                            <div className="flex items-center mb-4">
                                <div className="text-4xl mr-4 group-hover:scale-110 transition-transform">
                                    {skill.icon}
                                </div>
                                <h3 className="text-xl font-semibold">{skill.name}</h3>
                            </div>

                            <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                                    className="bg-gradient-to-r from-accent to-purple-500 h-2.5 rounded-full"
                                ></motion.div>
                            </div>
                            <div className="text-right text-sm text-gray-400 mt-2">
                                {skill.level}%
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
