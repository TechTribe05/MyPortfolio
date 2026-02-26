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
      </motion.div>

      {/* Profile Section with Circular Image */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row items-center gap-12 mb-20"
      >
        {/* Circular Image Placeholder */}
        <div className="relative group">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl">
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              {/* Replace src with your actual image path */}
              <img 
                src="/api/placeholder/400/400" 
                alt="Redeemer A Moses"
                className="w-full h-full object-cover"
              />
              {/* Fallback icon if image doesn't load */}
              <User className="absolute text-primary/50" size={80} />
            </div>
          </div>
          {/* Animated ring around image */}
          <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping opacity-75" />
        </div>

        {/* About Text Content */}
        <div className="flex-1">
          <h3 className="text-3xl font-bold mb-4 gradient-text">
            Hi, I'm Redeemer A Moses
          </h3>
          <div className="space-y-4 text-gray-300">
            <p>
              A Full-Stack Developer passionate about building clean, scalable, and user-focused web applications. 
              I enjoy turning ideas into functional digital products that are fast, intuitive, and built for real-world use.
            </p>
            <p>
              My journey into development started with curiosity about how websites work, and it quickly grew into 
              a passion for building complete systems — from responsive user interfaces to robust backend architecture. 
              Since then, I've developed projects ranging from business tools and management systems to interactive 
              frontend applications, each strengthening my problem-solving skills and technical depth.
            </p>
            <p>
              I work across the full stack using <span className="text-primary font-semibold">React.js, Tailwind CSS, Node.js, Express, and MongoDB</span>, 
              creating seamless connections between frontend experiences and backend logic. I focus on writing 
              maintainable code, designing mobile-first interfaces, and building applications that scale as users grow.
            </p>
            <p>
              What drives me most is solving real problems with technology. I'm especially interested in building 
              SaaS platforms, e-commerce solutions, and digital tools that simplify everyday processes for businesses 
              and users. I'm continuously learning, improving, and pushing my skills forward — always aiming to build 
              products that are not just functional, but meaningful.
            </p>
            <p className="text-primary font-medium">
              If you're looking for a developer who combines technical skill with creativity, attention to detail, 
              and a growth mindset, I'd love to collaborate.
            </p>
          </div>
        </div>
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
    </section>
  );
};

export default About;