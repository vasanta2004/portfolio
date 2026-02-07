import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-secondary">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        {/* Placeholder for now, could be an illustration or photo */}
                        <div className="relative group">
                            <div className="absolute inset-0 bg-accent rounded-lg transform translate-x-2 translate-y-2 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform"></div>
                            <div className="relative bg-primary border border-gray-700 p-8 rounded-lg shadow-xl">
                                <code className="text-sm text-green-400">
                                    <span className="text-purple-400">const</span> developer = <span className="text-yellow-400">{"{"}</span><br />
                                    &nbsp;&nbsp;name: <span className="text-green-300">"Vasanta S Mathad"</span>,<br />
                                    &nbsp;&nbsp;role: <span className="text-green-300">"Full Stack Developer"</span>,<br />
                                    &nbsp;&nbsp;education: <span className="text-green-300">"BCA, Karnataka University"</span>,<br />
                                    &nbsp;&nbsp;location: <span className="text-green-300">"Hubli, Karnataka"</span>,<br />
                                    <span className="text-yellow-400">{"}"}</span>;
                                </code>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="text-gray-300 leading-relaxed"
                    >
                        <p className="mb-6">
                            I am a passionate <span className="text-accent font-semibold">fresher</span> eager to launch my career in software development.
                            Currently pursuing my MCA, I have built a strong foundation in computer science principles and modern web technologies.
                        </p>
                        <p className="mb-6">
                            My journey started with a fascination for how things work on the web, leading me to explore everything from
                            backend logic with <span className="text-white">Python</span> and <span className="text-white">PHP</span> to frontend magic with <span className="text-white">HTML, CSS,</span> and <span className="text-white">JavaScript</span>.
                        </p>
                        <p>
                            I thrive in environments that challenge me to learn and grow. My goal is to contribute to innovative projects
                            while continuously honing my skills in full-stack development.
                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="flex items-center space-x-2">
                                <span className="text-accent">▹</span>
                                <span>Problem Solver</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="text-accent">▹</span>
                                <span>Fast Learner</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="text-accent">▹</span>
                                <span>Team Player</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="text-accent">▹</span>
                                <span>Detail Oriented</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
