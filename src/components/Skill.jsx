import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Zap, Database } from 'lucide-react';

const Skills = ({ setCursorVariant }) => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend',
      skills: [
        { name: 'React', level: 85, color: 'from-cyan-500 to-blue-500' },
        { name: 'JavaScript', level: 65, color: 'from-blue-500 to-blue-700' },
        { name: 'Tailwind', level: 55, color: 'from-teal-400 to-cyan-500' },
        { name: 'Html', level: 71, color: 'from-blue-500 to-pink-700' },
        { name: 'Css', level: 45, color: 'from-blue-500 to-orange-700' },
      ],
    },
    {
      icon: Palette,
      title: 'Design',
      skills: [
        { name: 'Figma', level: 50, color: 'from-purple-500 to-pink-500' },
        { name: 'Framer Motion', level: 45, color: 'from-blue-500 to-purple-500' },
      ],
    },
    {
      icon: Database,
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 60, color: 'from-green-500 to-green-700' },
        { name: 'Firebase', level: 63, color: 'from-yellow-500 to-orange-500' },
        { name: 'MongoDB', level: 45, color: 'from-green-600 to-green-800' },
        { name: 'PostgreSQL', level: 50, color: 'from-blue-400 to-blue-600' },
      ],
    },
    {
      icon: Zap,
      title: 'Tools',
      skills: [
        { name: 'Git', level: 38, color: 'from-orange-500 to-red-500' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm text-primary font-semibold tracking-wider">SKILLS</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
          Technical{' '}
          <span className="gradient-text">Expertise</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A comprehensive toolkit for modern web development and design.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="glass-effect p-6 rounded-2xl"
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center mr-4">
                <category.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-semibold">{category.title}</h3>
            </div>

            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex}>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-2 glass-effect rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + skillIndex * 0.1 }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Animated Skills Visualization */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="glass-effect rounded-2xl p-8 mt-12"
      >
        <h3 className="text-2xl font-semibold mb-8 text-center">Skills in Action</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            'React.js', 'JavaScript', 'Html', 'Css', 'Tailwind', 'Node.js',
            'MongoDB', 'Git',
          ].map((skill, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, delay: index * 0.05 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="px-6 py-3 glass-effect rounded-full"
              onMouseEnter={() => setCursorVariant('text')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;