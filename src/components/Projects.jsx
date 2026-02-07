import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
    {
        title: 'Personal Portfolio',
        description: 'A modern, responsive portfolio website built with React, Vite, Tailwind CSS, and Framer Motion. Features smooth animations, glassmorphism design, and mobile responsiveness.',
        tech: ['React', 'Tailwind', 'Framer Motion'],
        github: '#',
        demo: '#'
    },
    {
        title: 'Event Management System',
        description: 'A comprehensive web application for managing events, bookings, and user registrations. Includes admin dashboard, dynamic event listings, and secure authentication.',
        tech: ['Python', 'Django', 'MySQL', 'HTML/CSS'],
        github: '#',
        demo: '#'
    },
    {
        title: 'Student Database Manager',
        description: 'A desktop application or web interface to manage student records, grades, and attendance. Demonstrates CRUD operations and database management skills.',
        tech: ['PHP', 'MySQL', 'Bootstrap'],
        github: '#',
        demo: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-primary">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="glass rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group"
                        >
                            <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
                                {/* Project Placeholder Image/Effect */}
                                <div className="absolute inset-0 bg-accent/10 group-hover:bg-accent/20 transition-colors"></div>
                                <h3 className="text-2xl font-bold text-gray-500 group-hover:text-white transition-colors z-10">{project.title}</h3>
                            </div>

                            <div className="p-6">
                                <p className="text-gray-300 mb-4 h-24 overflow-hidden text-ellipsis">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech) => (
                                        <span key={tech} className="text-xs font-mono bg-secondary px-2 py-1 rounded text-accent">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex justify-between items-center">
                                    <a href={project.github} className="flex items-center text-sm text-gray-400 hover:text-white transition-colors">
                                        <FaGithub className="mr-2" /> Code
                                    </a>
                                    <a href={project.demo} className="flex items-center text-sm text-accent hover:text-accent-glow transition-colors">
                                        <FaExternalLinkAlt className="mr-2" /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
