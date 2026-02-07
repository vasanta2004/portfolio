import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full z-0">
                <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="container mx-auto px-6 z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6 inline-block"
                >
                    <div className="text-accent font-medium tracking-wide mb-4">HELLO, I'M</div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                        Vasanta S Mathad
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-gray-400 font-light mb-8">
                        Full Stack Developer & <span className="text-accent">Tech Enthusiast</span>
                    </h2>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="max-w-2xl mx-auto text-gray-400 text-lg mb-10 leading-relaxed"
                >
                    I build exceptional digital experiences. Currently focused on mastering modern web technologies
                    to create accessible, human-centered products.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="flex justify-center space-x-6 mb-12"
                >
                    <a href="#contact" className="px-8 py-3 rounded-full bg-accent text-primary font-bold hover:shadow-lg hover:shadow-accent/50 transition-all transform hover:-translate-y-1">
                        Contact Me
                    </a>
                    <a href="/resume.pdf" download className="px-8 py-3 rounded-full border border-gray-600 hover:border-accent hover:text-accent transition-all transform hover:-translate-y-1">
                        Download CV
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="flex justify-center space-x-8 text-2xl text-gray-400"
                >
                    {/* Add actual links later */}
                    <a href="#" className="hover:text-white transition-colors"><FaLinkedin /></a>
                    <a href="#" className="hover:text-white transition-colors"><FaGithub /></a>
                    <a href="mailto:vasantamathad10@gmail.com" className="hover:text-white transition-colors"><FaEnvelope /></a>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
            >
                <span className="text-gray-500 text-sm tracking-widest">SCROLL DOWN</span>
            </motion.div>
        </section>
    );
};

export default Hero;
