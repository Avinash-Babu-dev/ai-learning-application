import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Trash2, Brain, BookOpen, MessageSquare, Calendar } from 'lucide-react';
import moment from 'moment';

const DocumentCard = ({ document, onSelect, onDelete, selected = false }) => {
  const actions = [
    { icon: MessageSquare, label: 'Chat', color: 'text-violet-600' },
    { icon: BookOpen, label: 'Cards', color: 'text-indigo-600' },
    { icon: Brain, label: 'Quiz', color: 'text-pink-600' },
  ];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`bg-white dark:bg-slate-800 rounded-2xl border-2 transition-all duration-200 overflow-hidden cursor-pointer
        ${selected
          ? 'border-violet-500 shadow-lg shadow-violet-500/20'
          : 'border-slate-100 dark:border-slate-700 hover:border-violet-200 hover:shadow-lg'
        }`}
      onClick={() => onSelect?.(document)}
    >
      {/* Colorful top bar */}
      <div className="h-1.5 bg-gradient-to-r from-violet-500 via-indigo-500 to-purple-500" />

      <div className="p-5">
        {/* File icon and name */}
        <div className="flex items-start gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/50 dark:to-indigo-900/50 flex items-center justify-center flex-shrink-0">
            <FileText size={22} className="text-violet-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-slate-800 dark:text-white text-sm leading-tight truncate">
              {document?.title || document?.filename || document?.originalName || 'Untitled Document'}
            </h3>
            <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
              <Calendar size={11} />
              {moment(document?.createdAt).fromNow()}
            </div>
          </div>
          <button
            onClick={e => { e.stopPropagation(); onDelete?.(document._id); }}
            className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
          >
            <Trash2 size={14} />
          </button>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-2">
          {actions.map(({ icon: Icon, label, color }) => (
            <div key={label} className="flex items-center gap-1 text-xs text-slate-400">
              <Icon size={12} className={color} />
              <span>{label}</span>
            </div>
          ))}
        </div>

        {selected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-3 pt-3 border-t border-violet-100 dark:border-slate-700"
          >
            <p className="text-xs text-violet-600 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
              Currently selected
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default DocumentCard;
