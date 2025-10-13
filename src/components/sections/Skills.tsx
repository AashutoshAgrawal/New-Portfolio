import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../../constants';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import { useTheme } from '../../contexts/ThemeContext';

const Skills: React.FC = () => {
  const { ref, controls } = useScrollAnimation();
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  // Hexagon path for unique skill display
  const hexagonPath = "M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z";

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full filter blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-secondary-500/10 rounded-full filter blur-3xl animate-pulse-slow" />
      </div>

      <div className="container-custom">
        <motion.div
          ref={ref}
          animate={controls}
          initial="hidden"
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
              <span className={theme === 'dark' ? 'text-gradient' : 'text-gradient-light'}>{skillsData.title}</span>
            </h2>
            <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-700'}`}>{skillsData.subtitle}</p>
          </motion.div>

          {/* Category Tabs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {skillsData.categories.map((category, index) => (
              <motion.button
                key={index}
                onClick={() => setSelectedCategory(index)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  selectedCategory === index
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                    : theme === 'dark' ? 'glass-effect text-gray-300 hover:text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.name}
              </motion.button>
            ))}
          </motion.div>

          {/* Skills Display - Honeycomb/Hexagon Layout */}
          <motion.div 
            variants={containerVariants}
            className="max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-8 justify-items-center">
              {skillsData.categories[selectedCategory].skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  className="relative group"
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  whileHover={{ scale: 1.1 }}
                >
                  {/* Hexagon Container */}
                  <div className="relative w-32 h-32">
                    {/* Background Hexagon */}
                    <svg
                      viewBox="0 0 100 100"
                      className="absolute inset-0 w-full h-full"
                    >
                      <defs>
                        <linearGradient id={`gradient-${skill.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#d946ef" stopOpacity="0.2" />
                        </linearGradient>
                      </defs>
                      <path
                        d={hexagonPath}
                        fill={`url(#gradient-${skill.name})`}
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                        className="group-hover:stroke-primary-400 transition-colors"
                      />
                      
                      {/* Progress Ring */}
                      <path
                        d={hexagonPath}
                        fill="none"
                        stroke="url(#gradient-progress)"
                        strokeWidth="2"
                        strokeDasharray={`${skill.level * 2.8} 280`}
                        className="transition-all duration-500"
                      />
                      
                      <defs>
                        <linearGradient id="gradient-progress" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0ea5e9" />
                          <stop offset="100%" stopColor="#d946ef" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Skill Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl mb-2">{skill.icon}</span>
                      <span className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{skill.name}</span>
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredSkill === skill.name ? 1 : 0 }}
                        className="text-primary-400 text-xs mt-1"
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                  </div>

                  {/* Tooltip */}
                  {hoveredSkill === skill.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-lg text-xs whitespace-nowrap z-10 ${theme === 'dark' ? 'bg-dark-100 text-white' : 'bg-gray-800 text-white shadow-lg'}`}
                    >
                      Proficiency: {skill.level}%
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Alternative Visualization - Skill Bars */}
            <motion.div 
              variants={itemVariants}
              className={`mt-16 rounded-2xl p-8 ${theme === 'dark' ? 'glass-effect' : 'bg-white shadow-xl border border-gray-200'}`}
            >
              <h3 className={`text-xl font-display font-semibold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Proficiency Overview
              </h3>
              <div className="space-y-4">
                {skillsData.categories[selectedCategory].skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-2">
                        <span>{skill.icon}</span>
                        <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{skill.name}</span>
                      </div>
                      <span className={`font-mono text-sm ${theme === 'dark' ? 'text-primary-400' : 'text-primary-600'}`}>{skill.level}%</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-dark-200' : 'bg-gray-200'}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
