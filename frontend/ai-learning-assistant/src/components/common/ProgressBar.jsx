import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ value = 0, max = 100, color = 'violet', showLabel = false, size = 'md', animated = true }) => {
  const percent = Math.min(Math.max((value / max) * 100, 0), 100);

  const colors = {
    violet: 'from-violet-500 to-indigo-500',
    emerald: 'from-emerald-500 to-teal-500',
    orange: 'from-orange-400 to-amber-500',
    rose: 'from-rose-500 to-pink-500',
    sky: 'from-sky-500 to-cyan-500',
  };

  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

  return (
    <div className="w-full">
      <div className={`w-full ${heights[size]} bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden`}>
        <motion.div
          initial={animated ? { width: 0 } : { width: `${percent}%` }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full bg-gradient-to-r ${colors[color]} rounded-full`}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-slate-500 mt-1 font-medium">{Math.round(percent)}%</p>
      )}
    </div>
  );
};

export default ProgressBar;
