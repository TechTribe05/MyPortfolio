// import React from 'react';
// import { motion } from 'framer-motion';
// import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';

// const Experience = ({ setCursorVariant }) => {
//   const experiences = [
//     {
//       company: 'Tech Innovations Inc.',
//       role: 'Lead Frontend Developer',
//       period: '2022 - Present',
//       location: 'San Francisco, CA',
//       achievements: [
//         'Led a team of 5 developers in building a scalable design system',
//         'Improved application performance by 40% through code optimization',
//         'Implemented micro-frontend architecture for better scalability',
//       ],
//       color: 'from-blue-500/20 to-cyan-500/20',
//     },
//     {
//       company: 'Digital Solutions Ltd.',
//       role: 'Senior UI Developer',
//       period: '2020 - 2022',
//       location: 'New York, NY',
//       achievements: [
//         'Developed 10+ React applications for enterprise clients',
//         'Created animation library used across 50+ projects',
//         'Mentored 3 junior developers',
//       ],
//       color: 'from-purple-500/20 to-pink-500/20',
//     },
//     {
//       company: 'Creative Web Agency',
//       role: 'Frontend Developer',
//       period: '2018 - 2020',
//       location: 'Austin, TX',
//       achievements: [
//         'Built responsive websites for 30+ clients',
//         'Implemented modern CSS techniques and animations',
//         'Collaborated with designers on UX improvements',
//       ],
//       color: 'from-orange-500/20 to-yellow-500/20',
//     },
//   ];

//   const certifications = [
//     { name: 'AWS Certified Developer', issuer: 'Amazon', year: '2023' },
//     { name: 'React Advanced Certification', issuer: 'Meta', year: '2022' },
//     { name: 'UI/UX Design Specialization', issuer: 'Google', year: '2021' },
//     { name: 'Frontend Masters Certificate', issuer: 'Frontend Masters', year: '2020' },
//   ];

//   return (
//     <section id="experience" className="py-20">
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         viewport={{ once: true }}
//         className="text-center mb-16"
//       >
//         <span className="text-sm text-primary font-semibold tracking-wider">EXPERIENCE</span>
//         <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
//           Career{' '}
//           <span className="gradient-text">Journey</span>
//         </h2>
//         <p className="text-gray-400 max-w-2xl mx-auto">
//           Years of experience building digital products and leading development teams.
//         </p>
//       </motion.div>

//       <div className="grid lg:grid-cols-3 gap-8 mb-16">
//         {/* Stats */}
//         <motion.div
//           initial={{ opacity: 0, x: -50 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           className="lg:col-span-1 space-y-6"
//         >
//           {[
//             { icon: Briefcase, label: 'Years Experience', value: '5+' },
//             { icon: Award, label: 'Projects Completed', value: '50+' },
//             { icon: Calendar, label: 'Happy Clients', value: '30+' },
//             { icon: MapPin, label: 'Companies Worked', value: '10+' },
//           ].map((stat, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.05 }}
//               className="glass-effect p-6 rounded-2xl text-center"
//               onMouseEnter={() => setCursorVariant('hover')}
//               onMouseLeave={() => setCursorVariant('default')}
//             >
//               <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
//               <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
//               <div className="text-gray-400">{stat.label}</div>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Experience Timeline */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="lg:col-span-2"
//         >
//           <div className="space-y-6">
//             {experiences.map((exp, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, x: 50 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: index * 0.2 }}
//                 whileHover={{ scale: 1.02 }}
//                 className={`glass-effect p-6 rounded-2xl relative overflow-hidden group`}
//                 onMouseEnter={() => setCursorVariant('hover')}
//                 onMouseLeave={() => setCursorVariant('default')}
//               >
//                 <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
//                 <div className="relative z-10">
//                   <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
//                     <div>
//                       <h3 className="text-xl font-semibold">{exp.role}</h3>
//                       <div className="flex items-center text-gray-400 mt-1">
//                         <Briefcase size={16} className="mr-2" />
//                         {exp.company}
//                       </div>
//                     </div>
//                     <div className="flex items-center mt-2 md:mt-0">
//                       <Calendar size={16} className="mr-2 text-primary" />
//                       <span className="text-sm glass-effect px-3 py-1 rounded-full">
//                         {exp.period}
//                       </span>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-center text-gray-400 mb-4">
//                     <MapPin size={16} className="mr-2" />
//                     {exp.location}
//                   </div>

//                   <ul className="space-y-2">
//                     {exp.achievements.map((achievement, idx) => (
//                       <motion.li
//                         key={idx}
//                         initial={{ opacity: 0, x: -20 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: idx * 0.1 }}
//                         className="flex items-start"
//                       >
//                         <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3" />
//                         {achievement}
//                       </motion.li>
//                     ))}
//                   </ul>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>

//       {/* Certifications */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         viewport={{ once: true }}
//         className="glass-effect rounded-2xl p-8"
//       >
//         <h3 className="text-2xl font-semibold mb-8 text-center">Certifications</h3>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {certifications.map((cert, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, scale: 0 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               whileHover={{ scale: 1.05 }}
//               className="text-center p-6"
//               onMouseEnter={() => setCursorVariant('hover')}
//               onMouseLeave={() => setCursorVariant('default')}
//             >
//               <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
//                 <Award className="text-primary" size={32} />
//               </div>
//               <h4 className="font-semibold mb-2">{cert.name}</h4>
//               <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
//               <span className="text-primary text-sm">{cert.year}</span>
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>
//     </section>
//   );
// };

// export default Experience;