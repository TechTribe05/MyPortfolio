import React from 'react';
import { motion } from 'framer-motion';
import { User, Target, Award, Heart } from 'lucide-react';

const About = ({ setCursorVariant }) => {
  const aboutCards = [
    {
      icon: User,
      title: 'Background',
      description: 'Passionate web developer with 1+ year of hands-on experience building responsive and user-friendly web applications.',
      color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      icon: Target,
      title: 'Mission',
      description: 'Create beautiful, functional web experiences that make a difference',
      color: 'from-purple-500/20 to-pink-500/20',
    },
    {
      icon: Award,
      title: 'Achievements',
      description: 'Design excellence and innovation',
      color: 'from-orange-500/20 to-yellow-500/20',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Love for clean code and pixel-perfect designs',
      color: 'from-red-500/20 to-pink-500/20',
    },
  ];

  return (
    <section id="about" className="py-20">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-sm text-primary font-semibold tracking-wider">ABOUT ME</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
          Crafting Digital{' '}
          <span className="gradient-text">Experiences</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          I combine technical expertise with creative vision to build web applications 
          that are not only functional but also delightful to use.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {aboutCards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className={`glass-effect p-6 rounded-2xl card-hover relative overflow-hidden group`}
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className="relative z-10">
              <div className="w-12 h-12 glass-effect rounded-xl flex items-center justify-center mb-4">
                <card.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
              <p className="text-gray-400">{card.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Animated Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary via-secondary to-transparent" />
        
        {[
          { year: '2026', title: 'Senior Developer', desc: 'Built complex dashboards' },
          { year: '2025', title: 'FullStack Developer', desc: 'Started career journey' },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
          >
            <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
              <div className="glass-effect p-6 rounded-2xl inline-block">
                <span className="text-primary font-bold">{item.year}</span>
                <h4 className="text-xl font-semibold mt-2">{item.title}</h4>
                <p className="text-gray-400 mt-1">{item.desc}</p>
              </div>
            </div>
            <div className="w-8 h-8 glass-effect rounded-full flex items-center justify-center relative z-10">
              <div className="w-3 h-3 bg-primary rounded-full" />
            </div>
            <div className="w-1/2" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default About;