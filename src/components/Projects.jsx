import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiVideo } from 'react-icons/fi';

const PROJECTS_DATA = [
  {
    title: 'Measure Your Scientific Temper',
    description: 'A web-based platform to evaluate and enhance scientific literacy and scientific temper among individuals through structured assessments and performance analysis. Features secure user authentication, assessment management, result tracking, responsive interfaces, and database-driven functionalities for efficient data collection, storage, and reporting.',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=600&h=400&fit=crop',
    tags: ['Laravel', 'PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/kumarniteshbth/scieval-platform',
    live: 'https://scieval-platform.onrender.com/',
    date: 'Jun 2026',
  },
  {
    title: 'Apollo Hospital Management System',
    description: 'A full-stack hospital management system for managing patients, doctors, appointments, billing, and medical records. Built with PHP & MySQL backend featuring role-based authentication, reducing admin workload by 40% and improving data retrieval speed by 55%.',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=600&h=400&fit=crop',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/kumarniteshbth/Apllo-Hospital-management',
    date: 'Apr 2025',
  },
  {
    title: 'Smart Farming — Pest & Disease Alert System',
    description: 'A real-time pest and disease alert web platform for farmers featuring interactive dashboards and dynamic data rendering. Built with JavaScript to streamline agricultural advisory services and help farmers act quickly against crop threats.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=600&h=400&fit=crop',
    tags: ['JavaScript', 'HTML', 'CSS', 'AgriTech', 'Smart Farming'],
    github: 'https://github.com/kumarniteshbth/Farmer',
    demo: 'https://www.linkedin.com/posts/niteshkumarbth_smartfarming-agritech-pestdetection-activity-7409963110259879936-IImI',
    date: 'Dec 2025',
  },
  {
    title: 'Infectious Disease Trends — Analyze & Visualize',
    description: 'Analyzed infectious disease data (2001–2010) to identify trends, patterns, and high-risk areas. Created interactive Excel dashboards with pivot tables and charts, improving report readability by 60% and data clarity by 45%.',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=600&h=400&fit=crop',
    tags: ['Microsoft Excel', 'Data Analysis', 'Visualization', 'Pivot Tables'],
    github: 'https://github.com/kumarniteshbth/Infectious-Disease-Trends-Analyze-and-visualize',
    date: 'Sep 2025',
  },
  {
    title: 'Job Portal Website',
    description: 'A job portal website built with HTML showcasing job listings, search functionality, and a clean recruiter-friendly interface. Designed to connect employers and job seekers efficiently.',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=600&h=400&fit=crop',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/kumarniteshbth/Job-Portal',
    date: 'Mar 2024',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-dark-200 transition-colors duration-300">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-primary-500">Projects</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1 }
              }}
              transition={{ duration: 0.6, type: 'spring' }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-2xl overflow-hidden group flex flex-col h-full hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500"
            >
              <div className="relative overflow-hidden h-48 sm:h-64">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                  {project.github && (
                    <motion.a 
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      title="Source Code" 
                      className="p-4 bg-white dark:bg-dark-100 rounded-full text-slate-800 dark:text-white shadow-xl"
                    >
                      <FiGithub size={22} />
                    </motion.a>
                  )}
                  {project.demo && (
                    <motion.a 
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.demo} 
                      target="_blank" 
                      rel="noreferrer" 
                      title="Watch Demo Video" 
                      className="p-4 bg-white dark:bg-dark-100 rounded-full text-primary-500 shadow-xl"
                    >
                      <FiVideo size={22} />
                    </motion.a>
                  )}
                  {project.live && (
                    <motion.a 
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.live} 
                      target="_blank" 
                      rel="noreferrer" 
                      title="Live Project" 
                      className="p-4 bg-primary-500 text-white rounded-full shadow-xl"
                    >
                      <FiExternalLink size={22} />
                    </motion.a>
                  )}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-3 dark:text-white group-hover:text-primary-500 transition-colors">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
