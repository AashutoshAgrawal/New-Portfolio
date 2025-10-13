import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

const BackgroundShapes: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Floating Circles */}
      <motion.div
        className={`absolute -top-20 -left-20 w-96 h-96 rounded-full ${
          theme === 'dark' 
            ? 'bg-gradient-to-br from-primary-500/10 to-transparent' 
            : 'bg-gradient-to-br from-blue-300/20 to-transparent'
        }`}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className={`absolute top-1/3 -right-32 w-80 h-80 rounded-full ${
          theme === 'dark' 
            ? 'bg-gradient-to-br from-secondary-500/10 to-transparent' 
            : 'bg-gradient-to-br from-purple-300/20 to-transparent'
        }`}
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating Triangles */}
      <motion.svg
        className="absolute bottom-20 left-1/4 w-32 h-32"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <polygon
          points="50,10 90,90 10,90"
          fill={theme === 'dark' ? 'rgba(14,165,233,0.05)' : 'rgba(59,130,246,0.08)'}
          stroke={theme === 'dark' ? 'rgba(14,165,233,0.1)' : 'rgba(59,130,246,0.15)'}
          strokeWidth="1"
        />
      </motion.svg>

      {/* Floating Hexagon */}
      <motion.svg
        className="absolute top-1/2 right-1/3 w-24 h-24"
        animate={{
          y: [0, 20, 0],
          x: [0, -20, 0],
          rotate: [0, 60, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <polygon
          points="50,5 90,25 90,75 50,95 10,75 10,25"
          fill={theme === 'dark' ? 'rgba(217,70,239,0.05)' : 'rgba(168,85,247,0.08)'}
          stroke={theme === 'dark' ? 'rgba(217,70,239,0.1)' : 'rgba(168,85,247,0.15)'}
          strokeWidth="1"
        />
      </motion.svg>

      {/* Gradient Mesh Background */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme === 'dark' ? '#0ea5e9' : '#60a5fa'} stopOpacity="0.1" />
            <stop offset="100%" stopColor={theme === 'dark' ? '#d946ef' : '#c084fc'} stopOpacity="0.05" />
          </linearGradient>
          
          <linearGradient id="gradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={theme === 'dark' ? '#d946ef' : '#f472b6'} stopOpacity="0.1" />
            <stop offset="100%" stopColor={theme === 'dark' ? '#0ea5e9' : '#38bdf8'} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        
        {/* Wavy Lines */}
        <motion.path
          d="M0,100 Q250,50 500,100 T1000,100 L1000,200 L0,200 Z"
          fill="url(#gradient1)"
          filter="url(#glow)"
          animate={{
            d: [
              "M0,100 Q250,50 500,100 T1000,100 L1000,200 L0,200 Z",
              "M0,100 Q250,150 500,100 T1000,100 L1000,200 L0,200 Z",
              "M0,100 Q250,50 500,100 T1000,100 L1000,200 L0,200 Z",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.path
          d="M0,300 Q350,250 700,300 T1400,300 L1400,400 L0,400 Z"
          fill="url(#gradient2)"
          filter="url(#glow)"
          animate={{
            d: [
              "M0,300 Q350,250 700,300 T1400,300 L1400,400 L0,400 Z",
              "M0,300 Q350,350 700,300 T1400,300 L1400,400 L0,400 Z",
              "M0,300 Q350,250 700,300 T1400,300 L1400,400 L0,400 Z",
            ],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </svg>

      {/* Floating Dots Pattern */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 rounded-full ${
              theme === 'dark' ? 'bg-white/20' : 'bg-gray-600/20'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default BackgroundShapes;

