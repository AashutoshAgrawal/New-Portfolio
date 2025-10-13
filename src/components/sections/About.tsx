import React from 'react';
import { motion } from 'framer-motion';
import { aboutData } from '../../constants';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import { useTheme } from '../../contexts/ThemeContext';

const About: React.FC = () => {
  const { ref, controls } = useScrollAnimation();
  const { theme } = useTheme();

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

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-500/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-500/10 rounded-full filter blur-3xl" />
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
              <span className={theme === 'dark' ? 'text-gradient' : 'text-gradient-light'}>{aboutData.title}</span>
            </h2>
            <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-700'}`}>{aboutData.subtitle}</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Bio and Description */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className={`${theme === 'dark' ? 'glass-effect' : 'glass-effect-light'} rounded-2xl p-8`}>
                <h3 className={`text-2xl font-display font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Who I Am
                </h3>
                <p className={`leading-relaxed whitespace-pre-line ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {aboutData.description}
                </p>
              </div>

              {/* Interests */}
              <div className={`${theme === 'dark' ? 'glass-effect' : 'glass-effect-light'} rounded-2xl p-8`}>
                <h3 className={`text-xl font-display font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  My Interests
                </h3>
                <div className="flex flex-wrap gap-3">
                  {aboutData.interests.map((interest, index) => (
                    <motion.span
                      key={index}
                      className={`px-4 py-2 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full text-sm border ${theme === 'dark' ? 'text-gray-300 border-primary-500/30' : 'text-gray-700 border-primary-500/50'}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Stats and Visual Elements */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {aboutData.highlights.map((stat, index) => (
                  <motion.div
                    key={index}
                    className={`${theme === 'dark' ? 'glass-effect' : 'glass-effect-light'} rounded-xl p-6 text-center`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                      className={`text-3xl sm:text-4xl font-bold mb-2 ${theme === 'dark' ? 'text-gradient' : 'text-gradient-light'}`}
                    >
                      {stat.number}
                    </motion.div>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Interactive Element - Career Timeline */}
              <div className={`${theme === 'dark' ? 'glass-effect' : 'glass-effect-light'} rounded-2xl p-8`}>
                <h3 className={`text-xl font-display font-semibold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  My Journey
                </h3>
                <div className="space-y-4">
                  {[
                    { year: '2019', event: 'Started Professional Journey', color: 'from-blue-500 to-cyan-500' },
                    { year: '2020', event: 'Mastered Full Stack Development', color: 'from-purple-500 to-pink-500' },
                    { year: '2022', event: 'Led Major Projects', color: 'from-green-500 to-emerald-500' },
                    { year: '2024', event: 'Expanding Into AI/ML', color: 'from-orange-500 to-red-500' },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-4"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                    >
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center text-white font-bold text-xs`}>
                        {item.year}
                      </div>
                      <div className="flex-1">
                        <div className="h-0.5 bg-gradient-to-r from-white/20 to-transparent" />
                      </div>
                      <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{item.event}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
