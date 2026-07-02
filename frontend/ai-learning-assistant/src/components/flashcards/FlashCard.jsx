import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, RotateCcw } from 'lucide-react';

const FlashCard = ({ card, onStar, isStarred = false }) => {
  const [flipped, setFlipped] = useState(false);

  // Log card data for debugging
  console.log('🎴 Rendering flashcard:', card);

  return (
    <div className="relative w-full" style={{ perspective: '1200px' }}>
      <motion.div
        className="relative w-full cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        onClick={() => setFlipped(!flipped)}
      >
        {/* Front */}
        <div
          className="w-full min-h-64 rounded-3xl bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 p-8 flex flex-col items-center justify-center text-center shadow-2xl shadow-violet-500/30"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="absolute top-4 right-4">
            <button
              onClick={e => { e.stopPropagation(); onStar?.(); }}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Star size={16} className={isStarred ? 'text-yellow-300 fill-yellow-300' : 'text-white/60'} />
            </button>
          </div>
          <div className="absolute top-4 left-4 px-2.5 py-1 bg-white/15 rounded-lg">
            <span className="text-white/70 text-xs font-semibold uppercase tracking-wide">Question</span>
          </div>
          <p className="text-white text-xl font-bold leading-relaxed mt-6">
            {card?.question || card?.front || card?.term || 'No question available'}
          </p>
          <div className="absolute bottom-4 flex items-center gap-1.5 text-white/40 text-xs">
            <RotateCcw size={11} />
            <span>Tap to reveal answer</span>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 w-full min-h-64 rounded-3xl bg-white dark:bg-slate-800 border-2 border-violet-200 dark:border-violet-800 p-8 flex flex-col items-center justify-center text-center shadow-2xl"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="absolute top-4 left-4 px-2.5 py-1 bg-violet-100 dark:bg-violet-900/50 rounded-lg">
            <span className="text-violet-600 dark:text-violet-400 text-xs font-semibold uppercase tracking-wide">Answer</span>
          </div>
          <p className="text-slate-700 dark:text-white text-lg font-semibold leading-relaxed mt-6">
            {card?.answer || card?.back || card?.definition || 'No answer available'}
          </p>
          <div className="absolute bottom-4 flex items-center gap-1.5 text-slate-300 dark:text-slate-500 text-xs">
            <RotateCcw size={11} />
            <span>Tap to flip back</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FlashCard;
