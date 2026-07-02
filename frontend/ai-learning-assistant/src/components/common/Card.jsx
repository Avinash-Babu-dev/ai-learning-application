import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = false, glass = false, onClick }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: '0 20px 40px rgba(109,40,217,0.12)' } : {}}
      onClick={onClick}
      className={`
        rounded-2xl border
        ${glass
          ? 'bg-white/10 backdrop-blur-xl border-white/20'
          : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700'
        }
        ${hover ? 'cursor-pointer' : ''}
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;
