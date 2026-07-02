import React from 'react';
import { motion } from 'framer-motion';
import { FileQuestion, AlertCircle } from 'lucide-react';

export const EmptyState = ({ icon, title, description, action }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center py-20 text-center"
  >
    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-50 to-indigo-100 flex items-center justify-center mb-6 shadow-inner">
      {icon || <FileQuestion size={36} className="text-violet-400" />}
    </div>
    <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-2">{title || 'Nothing here yet'}</h3>
    {description && <p className="text-slate-400 max-w-sm text-sm leading-relaxed mb-6">{description}</p>}
    {action && action}
  </motion.div>
);

export const ErrorState = ({ title, description, onRetry }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center py-20 text-center"
  >
    <div className="w-20 h-20 rounded-3xl bg-red-50 flex items-center justify-center mb-6">
      <AlertCircle size={36} className="text-red-400" />
    </div>
    <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-2">{title || 'Something went wrong'}</h3>
    {description && <p className="text-slate-400 max-w-sm text-sm mb-6">{description}</p>}
    {onRetry && (
      <button
        onClick={onRetry}
        className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
      >
        Try Again
      </button>
    )}
  </motion.div>
);

export default EmptyState;
