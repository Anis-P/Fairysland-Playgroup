import React from 'react';
import { motion } from 'framer-motion';

export const WaveTop = ({ color = "white" }) => (
  <div className="wave-container -mb-1">
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ fill: color }}>
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
    </svg>
  </div>
);

export const WaveBottom = ({ color = "white" }) => (
  <div className="wave-container -mt-1 rotate-180">
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ fill: color }}>
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
    </svg>
  </div>
);

export const Cloud = ({ className = "" }) => (
  <motion.div
    animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    className={`absolute opacity-60 pointer-events-none ${className}`}
  >
    <svg width="100" height="60" viewBox="0 0 100 60" fill="white">
      <circle cx="20" cy="40" r="20" />
      <circle cx="50" cy="30" r="25" />
      <circle cx="80" cy="40" r="20" />
      <rect x="20" y="40" width="60" height="20" />
    </svg>
  </motion.div>
);
