import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaArrowDown, FaDownload } from 'react-icons/fa';
import { heroData, socialLinks, personalInfo } from '../../constants';
import useMousePosition from '../../hooks/useMousePosition';
import { useTheme } from '../../contexts/ThemeContext';
import Icon from '../common/Icon';

const Hero: React.FC = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const mousePosition = useMousePosition();
  const { theme } = useTheme();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % heroData.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const socialIcons = [
    { icon: FaGithub, href: socialLinks.github, label: 'GitHub' },
    { icon: FaLinkedin, href: socialLinks.linkedin, label: 'LinkedIn' },
    { icon: FaTwitter, href: socialLinks.twitter, label: 'Twitter' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient Orbs */}
        <motion.div
          className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full filter blur-3xl ${
            theme === 'dark' ? 'bg-primary-500/30' : 'bg-gradient-to-br from-primary-400/40 to-cyan-400/40'
          }`}
          animate={{
            x: mousePosition.x ? mousePosition.x * 0.05 : 0,
            y: mousePosition.y ? mousePosition.y * 0.05 : 0,
          }}
          transition={{ type: 'spring', stiffness: 50 }}
        />
        <motion.div
          className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full filter blur-3xl ${
            theme === 'dark' ? 'bg-secondary-500/30' : 'bg-gradient-to-br from-purple-400/40 to-pink-400/40'
          }`}
          animate={{
            x: mousePosition.x ? -mousePosition.x * 0.05 : 0,
            y: mousePosition.y ? -mousePosition.y * 0.05 : 0,
          }}
          transition={{ type: 'spring', stiffness: 50 }}
        />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(255,255,255,0.03)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container-custom px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="text-primary-400 font-mono text-sm sm:text-base">
              {heroData.greeting}
            </span>
          </motion.div>

          {/* Name with Gradient */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6"
          >
            <span className={theme === 'dark' ? 'text-gradient' : 'text-gradient-light'}>{heroData.name}</span>
          </motion.h1>

          {/* Animated Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 h-12 flex items-center justify-center"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={currentRoleIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className={`text-2xl sm:text-3xl md:text-4xl font-display ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
              >
                {heroData.roles[currentRoleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={`text-lg sm:text-xl max-w-2xl mx-auto mb-10 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
          >
            {heroData.subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            {heroData.ctaButtons.map((button, index) => (
              <motion.a
                key={index}
                href={button.href}
                className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                  button.primary
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] transform hover:scale-105'
                    : theme === 'dark' ? 'glass-effect text-white hover:bg-white/10' : 'glass-effect-light text-gray-800 hover:shadow-lg'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(button.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {button.text}
              </motion.a>
            ))}
          </motion.div>

          {/* Download Resume Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex justify-center mb-8"
          >
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30 hover:border-green-400/50 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]'
                  : 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border border-green-300 hover:bg-green-100 hover:border-green-400'
              }`}
            >
              <Icon icon={FaDownload} size={16} />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex justify-center space-x-4"
          >
            {socialIcons.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-lg transition-colors duration-300 ${
                  theme === 'dark' 
                    ? 'glass-effect text-gray-400 hover:text-white' 
                    : 'glass-effect-light text-gray-600 hover:text-gray-900 hover:shadow-lg'
                }`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <Icon icon={social.icon} size={24} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-400 cursor-pointer"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Icon icon={FaArrowDown} size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
