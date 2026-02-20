import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Github, Linkedin, Twitter } from 'lucide-react';

const Hero = ({ setCursorVariant }) => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-64 h-64 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-3xl -z-10"
          />
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 rounded-full glass-effect mb-6"
          >
            <Sparkles size={16} className="text-accent mr-2" />
            <span className="text-sm">FullStack Developer</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm{' '}
            <span className="gradient-text relative">
              Redeemer A Moses
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-secondary"
              />
            </span>
            <br />
            <span className="text-4xl md:text-6xl">FullStack Developer</span>
          </h1>

          <p className="text-gray-400 text-lg mb-8 max-w-xl">
            I craft immersive digital experiences with cutting-edge web technologies. 
            Specializing in React, html, css, javascript, animations, and modern UI design.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold flex items-center"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              View Projects
              <ArrowRight className="ml-2" size={20} />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 glass-effect rounded-lg font-semibold"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              Download CV
            </motion.button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {[Github, Linkedin, Twitter].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 glass-effect rounded-lg"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Column - 3D Card Effect */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-96"
          >
            {/* Main Card */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-xl" />
            
            <div className="relative glass-effect rounded-3xl p-8 h-full flex flex-col justify-between">
              {/* Floating Elements */}
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-lg"
              />
              
              <motion.div
                animate={{ x: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -right-4 w-40 h-40 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-full blur-lg"
              />

              {/* Card Content */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                  </div>
                  <span className="text-sm text-gray-400">portfolio.jsx</span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <code className="text-gray-300">const developer = {'{'}</code>
                  </div>
                  <div className="ml-4 space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-accent">name:</span>
                      <span className="text-primary">'Redeemer A Moses'</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-accent">role:</span>
                      <span className="text-secondary">'FullStack Developer'</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-accent">skills:</span>
                      <span className="text-gray-300">['React.js', 'Animation', 'html', 'css', 'Tailwind', 'javascript', 'Node.js']</span>
                    </div>
                  </div>
                  <code className="text-gray-300">{'}'}</code>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
                {[
                  { value: '5+', label: 'Projects' },
                  { value: '1+', label: 'Years Exp' },
                  { value: '100%', label: 'Satisfaction' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;