import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-secondary relative">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                    <p className="mt-4 text-gray-400">Feel free to reach out for collaborations or just a friendly hello</p>
                </motion.div>

                <div className="flex flex-col md:flex-row gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2 space-y-8"
                    >
                        <div className="glass p-6 rounded-lg flex items-start space-x-4 hover:bg-slate-800/50 transition-colors">
                            <div className="bg-accent/10 p-3 rounded-lg text-accent text-2xl">
                                <FaPhone />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Phone</h3>
                                <p className="text-gray-400">+91 8431458374</p>
                            </div>
                        </div>

                        <div className="glass p-6 rounded-lg flex items-start space-x-4 hover:bg-slate-800/50 transition-colors">
                            <div className="bg-accent/10 p-3 rounded-lg text-accent text-2xl">
                                <FaEnvelope />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Email</h3>
                                <p className="text-gray-400">vasantamathad10@gmail.com</p>
                            </div>
                        </div>

                        <div className="glass p-6 rounded-lg flex items-start space-x-4 hover:bg-slate-800/50 transition-colors">
                            <div className="bg-accent/10 p-3 rounded-lg text-accent text-2xl">
                                <FaMapMarkerAlt />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Location</h3>
                                <p className="text-gray-400">Hubli, Dharwad, Karnataka 581115</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2 glass p-8 rounded-xl"
                    >
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                                <input type="text" className="w-full bg-slate-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-accent text-white transition-colors" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                <input type="email" className="w-full bg-slate-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-accent text-white transition-colors" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                                <textarea rows="4" className="w-full bg-slate-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-accent text-white transition-colors resize-none" placeholder="Your message..."></textarea>
                            </div>
                            <button className="w-full bg-gradient-to-r from-accent to-purple-500 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2">
                                <span>Send Message</span>
                                <FaPaperPlane />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
