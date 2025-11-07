import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ThemeToggle from '../components/common/ThemeToggle';
import BackgroundShapes from '../components/common/BackgroundShapes';
import { helpHiveData } from '../constants';

const HelpHivePage: React.FC = () => {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen relative ${theme === 'dark' ? 'bg-dark-300' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}
    >
      <BackgroundShapes />
      <Navbar />
      <ThemeToggle />

      <main className="relative z-10 pt-20">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className={`text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-6`}>
                {helpHiveData.hero.title}
              </h1>
              <p className={`text-xl md:text-2xl mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {helpHiveData.hero.tagline}
              </p>
              <p className={`text-lg max-w-4xl mx-auto mb-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                {helpHiveData.hero.summary}
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={helpHiveData.technical.prototypeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  🚀 View Interactive Prototype
                </a>
                <a
                  href="#overview"
                  className={`px-8 py-3 border-2 rounded-full transition-colors font-medium ${
                    theme === 'dark' 
                      ? 'border-gray-400 text-gray-300 hover:bg-gray-400 hover:text-gray-900' 
                      : 'border-gray-600 text-gray-600 hover:bg-gray-600 hover:text-white'
                  }`}
                >
                  Read Case Study
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-12"
            >
              <img
                src={helpHiveData.hero.bannerImage}
                alt="HelpHive Platform"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid md:grid-cols-3 gap-6 text-center"
            >
              <div className={`p-6 rounded-xl backdrop-blur-md ${theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white/50 border border-gray-200'}`}>
                <h3 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Role</h3>
                <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{helpHiveData.hero.role}</p>
              </div>
              <div className={`p-6 rounded-xl backdrop-blur-md ${theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white/50 border border-gray-200'}`}>
                <h3 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Timeline</h3>
                <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{helpHiveData.hero.timeline}</p>
              </div>
              <div className={`p-6 rounded-xl backdrop-blur-md ${theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white/50 border border-gray-200'}`}>
                <h3 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Team</h3>
                <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{helpHiveData.hero.team}</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Project Overview */}
        <section id="overview" className={`py-20 px-4 ${theme === 'dark' ? 'bg-dark-400' : 'bg-gray-50'}`}>
          <div className="max-w-6xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`text-4xl font-bold text-center mb-12 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}
            >
              Project Overview
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className={`text-lg mb-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {helpHiveData.overview.description}
                </p>
                <h3 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Target Users</h3>
                <ul className="space-y-2">
                  {helpHiveData.overview.targetUsers.map((user, index) => (
                    <li key={index} className={`flex items-center ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                      {user}
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className={`p-8 rounded-2xl backdrop-blur-md ${theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white/50 border border-gray-200'}`}
              >
                <h3 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Unique Value Proposition</h3>
                <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  {helpHiveData.overview.uniqueValue}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Problem Statement */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`text-4xl font-bold text-center mb-12 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}
            >
              {helpHiveData.problem.title}
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <p className={`text-lg text-center mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {helpHiveData.problem.description}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {helpHiveData.problem.painPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`p-6 rounded-xl backdrop-blur-md ${theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white/50 border border-gray-200'}`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${theme === 'dark' ? 'bg-red-900/30' : 'bg-red-100'}`}>
                    <span className={`text-xl ${theme === 'dark' ? 'text-red-400' : 'text-red-600'}`}>⚠️</span>
                  </div>
                  <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{point}</p>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`text-center p-6 rounded-xl backdrop-blur-md ${theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white/50 border border-gray-200'}`}
            >
              <h3 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Existing Solutions</h3>
              <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{helpHiveData.problem.existingSolutions}</p>
            </motion.div>
          </div>
        </section>

        {/* Solution & Features */}
        <section className={`py-20 px-4 ${theme === 'dark' ? 'bg-dark-400' : 'bg-gray-50'}`}>
          <div className="max-w-6xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`text-4xl font-bold text-center mb-12 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}
            >
              {helpHiveData.solution.title}
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`text-lg text-center mb-12 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}
            >
              {helpHiveData.solution.description}
            </motion.p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {helpHiveData.solution.coreFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`p-6 rounded-xl text-center backdrop-blur-md ${theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white/50 border border-gray-200'}`}
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className={`text-xl font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{feature.name}</h3>
                  <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`p-8 rounded-2xl backdrop-blur-md ${theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-white/50 border border-gray-200'}`}
            >
              <h3 className={`text-2xl font-semibold mb-6 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Service Categories</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {helpHiveData.solution.serviceCategories.map((category, index) => (
                  <div key={index} className={`p-3 rounded-lg text-center ${theme === 'dark' ? 'bg-blue-900/30 border border-blue-800' : 'bg-blue-100 border border-blue-200'}`}>
                    <span className={`font-medium ${theme === 'dark' ? 'text-blue-300' : 'text-blue-700'}`}>{category}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`text-4xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}
            >
              Interested in Learning More?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`text-lg mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}
            >
              I'd love to discuss HelpHive's product strategy, user research insights, or any aspects of the PM process in more detail.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="/#contact"
                className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors font-medium"
              >
                Get In Touch
              </a>
              <a
                href={helpHiveData.technical.prototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-8 py-3 border-2 rounded-full transition-colors font-medium ${
                  theme === 'dark' 
                    ? 'border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-gray-900' 
                    : 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                }`}
              >
                View Prototype
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </motion.div>
  );
};

export default HelpHivePage;