import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, ChevronRight } from 'lucide-react';

const Projects = ({ setCursorVariant }) => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = ['all', 'react.js', 'node.js', 'animation', 'fullstack'];

  const projects = [
    {
      id: 1,
      title: 'Hair E-Commerce Platform',
      description: 'A modern hair e-commerce platform with real-time updates and interactive product visualization.',
      tags: ['reactjs', 'nodejs', 'express'],
      image: 'https://cdn.prod.website-files.com/6593ad1a04d90dc84a5d7cc7/6668651f753ee7424bc4d350_Wigs%20by%20Mandeville.webp',
      github: 'https://github.com/TechTribe05',
      live: 'https://arikehairline.onrender.com',
      featured: true,
    },
    {
      id: 2,
      title: 'Financial Dashboard',
      description: 'Interactive data visualization dashboard with ral-time analytics',
      tags: ['react', 'd3.js', 'chart.js', 'typescript'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w-800&auto=format&fit=crop',
      github: '#',
      live: '#',
      featured: true,
    },
    // {
    //   id: 3,
    //   title: 'AI Image Generator',
    //   description: 'AI-powered image generation with custom styling and effects',
    //   tags: ['nextjs', 'openai', 'tailwind', 'animation'],
    //   image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w-800&auto=format&fit=crop',
    //   github: '#',
    //   live: '#',
    //   featured: false,
    // },
    // {
    //   id: 4,
    //   title: 'Travel Assistant',
    //   description: 'Travel planning app with AR navigation and itinerary management',
    //   tags: ['react', 'mapbox', 'ar', 'node.js'],
    //   image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w-800&auto=format&fit=crop',
    //   github: '#',
    //   live: '#',
    //   featured: false,
    // },
    // {
    //   id: 5,
    //   title: 'Fitness Tracker',
    //   description: 'Wearable integration with motion tracking and AI coaching',
    //   tags: ['react native', 'graphql', 'aws', 'animation'],
    //   image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w-800&auto=format&fit=crop',
    //   github: '#',
    //   live: '#',
    //   featured: true,
    // },
    // {
    //   id: 6,
    //   title: 'Music Streaming',
    //   description: 'High-quality music streaming with social features',
    //   tags: ['nextjs', 'spotify api', 'web audio', 'pwa'],
    //   image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w-800&auto=format&fit=crop',
    //   github: '#',
    //   live: '#',
    //   featured: false,
    // },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.tags.includes(activeFilter));

  return (
    <section id="projects" className="py-20">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="text-sm text-primary font-semibold tracking-wider">PORTFOLIO</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
          Featured{' '}
          <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-8">
          A selection of recent projects showcasing my skills in modern web development.
        </p>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {filters.map((filter) => (
          <motion.button
            key={filter}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 rounded-full capitalize transition-all ${
              activeFilter === filter
                ? 'bg-gradient-to-r from-primary to-secondary text-white'
                : 'glass-effect text-gray-300 hover:text-white'
            }`}
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            {filter}
          </motion.button>
        ))}
      </motion.div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className={`glass-effect rounded-2xl overflow-hidden card-hover group ${
              project.featured ? 'lg:col-span-2' : ''
            }`}
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            {/* Project Image */}
            <div className="relative h-48 md:h-56 overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"
                animate={{ opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 w-full">
                  <div className="flex justify-center gap-4">
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 glass-effect rounded-full"
                    >
                      <Github size={20} />
                    </motion.a>
                    <motion.a
                      href={project.live}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 glass-effect rounded-full"
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Content */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm">{project.description}</p>
                </div>
                {project.featured && (
                  <span className="px-3 py-1 bg-gradient-to-r from-primary to-secondary text-xs rounded-full">
                    Featured
                  </span>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 glass-effect text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* View Project Button */}
              <motion.button
                whileHover={{ x: 5 }}
                className="flex items-center text-primary group"
                onMouseEnter={() => setCursorVariant('text')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                View Case Study
                <ChevronRight className="ml-2 group-hover:translate-x-2 transition-transform" size={16} />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Projects */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 glass-effect rounded-lg font-semibold flex items-center mx-auto"
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          <Eye className="mr-2" size={20} />
          View All Projects
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Projects;