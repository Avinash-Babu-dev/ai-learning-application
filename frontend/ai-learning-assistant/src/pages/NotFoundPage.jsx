import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, GraduationCap } from 'lucide-react';

const NotFoundPage = () => (
  <div className="min-h-screen bg-gradient-to-br from-violet-900 via-indigo-900 to-slate-900 flex items-center justify-center p-6">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 12, delay: 0.1 }}
        className="inline-flex w-20 h-20 rounded-3xl bg-violet-500/20 items-center justify-center mb-6"
      >
        <GraduationCap size={36} className="text-violet-300" />
      </motion.div>
      <h1 className="text-8xl font-black text-white/10 mb-2">404</h1>
      <h2 className="text-2xl font-bold text-white mb-3">Page not found</h2>
      <p className="text-violet-200/60 text-sm mb-8">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity"
      >
        <Home size={16} /> Back to Home
      </Link>
    </motion.div>
  </div>
);

export default NotFoundPage;