import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CartoonMouse = ({ state = 'neutral', message = '' }) => {
  const [blink, setBlink] = useState(false);

  // Blinking animation
  useEffect(() => {
    if (state === 'typing' || state === 'neutral') {
      const interval = setInterval(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 150);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [state]);

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Mickey Mouse Character with Image */}
      <motion.div
        animate={{
          y: state === 'success' ? [0, -20, 0, -10, 0] : state === 'sad' ? [0, 3, 0] : state === 'loading' ? [0, -10, 0] : 0,
          rotate: state === 'sad' ? [0, -3, 3, -3, 0] : state === 'success' ? [0, 5, -5, 0] : 0,
          scale: state === 'success' ? [1, 1.1, 1] : 1,
        }}
        transition={{
          duration: state === 'success' ? 1 : state === 'loading' ? 0.6 : 0.5,
          repeat: state === 'loading' ? Infinity : state === 'sad' ? 2 : state === 'success' ? 1 : 0,
          repeatType: 'reverse',
        }}
        className="relative"
      >
        {/* Cute Panda Image Container */}
        <div className="relative w-56 h-56">
          {/* Main Character Image - Using inline SVG for reliability */}
          <motion.div
            className="w-full h-full flex items-center justify-center"
            animate={{
              filter: state === 'sad' ? 'grayscale(20%) brightness(0.85)' : 'grayscale(0%) brightness(1)',
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Cute Panda SVG */}
            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
              {/* Ears */}
              <circle cx="50" cy="50" r="25" fill="#3d2817" />
              <circle cx="150" cy="50" r="25" fill="#3d2817" />
              
              {/* Head */}
              <circle cx="100" cy="100" r="70" fill="#f5f5f5" />
              
              {/* Cheeks */}
              <circle cx="60" cy="120" r="20" fill="#ffc0cb" opacity="0.6" />
              <circle cx="140" cy="120" r="20" fill="#ffc0cb" opacity="0.6" />
              
              {/* Eyes */}
              <ellipse cx="75" cy="90" rx="15" ry="20" fill="#3d2817" />
              <ellipse cx="125" cy="90" rx="15" ry="20" fill="#3d2817" />
              <circle cx="75" cy="85" r="5" fill="white" />
              <circle cx="125" cy="85" r="5" fill="white" />
              
              {/* Nose */}
              <ellipse cx="100" cy="110" rx="8" ry="6" fill="#3d2817" />
              
              {/* Mouth - changes based on state */}
              {state === 'sad' ? (
                <path d="M 85 125 Q 100 120 115 125" stroke="#3d2817" strokeWidth="3" fill="none" strokeLinecap="round" />
              ) : state === 'success' || state === 'happy' ? (
                <path d="M 80 120 Q 100 135 120 120" stroke="#3d2817" strokeWidth="3" fill="none" strokeLinecap="round" />
              ) : (
                <path d="M 85 125 Q 100 128 115 125" stroke="#3d2817" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              )}
              
              {/* Body bow */}
              <ellipse cx="100" cy="165" rx="12" ry="8" fill="#3d2817" />
            </svg>
          </motion.div>

          {/* Glow effect on success */}
          <AnimatePresence>
            {state === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: [0, 0.6, 0], scale: [0.8, 1.2, 1.4] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, repeat: 2 }}
                className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-green-400 to-blue-400 rounded-full blur-3xl -z-10"
              />
            )}
          </AnimatePresence>

          {/* Sad overlay - Dark cloud */}
          <AnimatePresence>
            {state === 'sad' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 0.3, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute inset-0 bg-slate-900/30 rounded-full"
              />
            )}
          </AnimatePresence>

          {/* Tears when sad - Multiple animated tears */}
          <AnimatePresence>
            {state === 'sad' && (
              <>
                {/* Left eye tears */}
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: [0, 1, 1, 0.8, 0], y: [0, 20, 40, 60, 80] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.2 }}
                  className="absolute top-32 left-20 w-3 h-5 bg-gradient-to-b from-blue-300 to-blue-500 rounded-full shadow-lg"
                  style={{ filter: 'drop-shadow(0 2px 6px rgba(59, 130, 246, 0.6))' }}
                />
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: [0, 1, 1, 0.8, 0], y: [0, 25, 45, 65, 85] }}
                  transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.4, delay: 0.6 }}
                  className="absolute top-32 left-[4.5rem] w-2.5 h-4 bg-gradient-to-b from-blue-200 to-blue-400 rounded-full shadow-lg"
                />
                
                {/* Right eye tears */}
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: [0, 1, 1, 0.8, 0], y: [0, 20, 40, 60, 80] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.2, delay: 0.4 }}
                  className="absolute top-32 right-20 w-3 h-5 bg-gradient-to-b from-blue-300 to-blue-500 rounded-full shadow-lg"
                  style={{ filter: 'drop-shadow(0 2px 6px rgba(59, 130, 246, 0.6))' }}
                />
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: [0, 1, 1, 0.8, 0], y: [0, 25, 45, 65, 85] }}
                  transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.4, delay: 1 }}
                  className="absolute top-32 right-[4.5rem] w-2.5 h-4 bg-gradient-to-b from-blue-200 to-blue-400 rounded-full shadow-lg"
                />

                {/* Splash effect at bottom */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: [0, 1.5, 0],
                    opacity: [0, 0.6, 0]
                  }}
                  transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-2 bg-blue-300/40 rounded-full blur-sm"
                />
              </>
            )}
          </AnimatePresence>

          {/* Happy sparkles on success */}
          <AnimatePresence>
            {state === 'success' && (
              <>
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0],
                      x: Math.cos((i * Math.PI * 2) / 8) * 60,
                      y: Math.sin((i * Math.PI * 2) / 8) * 60,
                    }}
                    transition={{ duration: 1, delay: i * 0.1, repeat: 2 }}
                    className="absolute top-1/2 left-1/2 text-2xl"
                  >
                    ✨
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>

          {/* Loading spinner around Mickey */}
          <AnimatePresence>
            {state === 'loading' && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-4 border-transparent border-t-violet-500 border-r-indigo-500 rounded-full"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Thumbs up on success - Large animated thumb with glow */}
        <AnimatePresence>
          {state === 'success' && (
            <motion.div
              initial={{ scale: 0, rotate: -90, x: 0, y: 0 }}
              animate={{ 
                scale: [0, 1.4, 1.2], 
                rotate: [0, 20, -20, 15, -15, 10, -10, 0],
                y: [0, -15, 0, -10, 0, -5, 0]
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ 
                scale: { type: 'spring', stiffness: 200, damping: 10 },
                rotate: { duration: 1, repeat: 2 },
                y: { duration: 0.5, repeat: 4, repeatType: 'reverse' }
              }}
              className="absolute -right-20 top-16 text-8xl"
              style={{ 
                filter: 'drop-shadow(0 8px 16px rgba(34, 197, 94, 0.4)) drop-shadow(0 0 20px rgba(34, 197, 94, 0.3))',
              }}
            >
              👍
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sad emoji overlay with animation */}
        <AnimatePresence>
          {state === 'sad' && (
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: -20 }}
              animate={{ 
                scale: [0, 1.3, 1.1], 
                opacity: 1,
                rotate: [0, -10, 10, -5, 5, 0],
                y: [0, -5, 0]
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ 
                type: 'spring', 
                stiffness: 200,
                rotate: { duration: 0.8, repeat: Infinity, repeatType: 'reverse' },
                y: { duration: 1, repeat: Infinity, repeatType: 'reverse' }
              }}
              className="absolute -left-16 top-12 text-6xl"
              style={{ filter: 'drop-shadow(0 4px 8px rgba(239, 68, 68, 0.3))' }}
            >
              😢
            </motion.div>
          )}
        </AnimatePresence>

        {/* Happy emoji overlay with bounce */}
        <AnimatePresence>
          {state === 'success' && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [0, 1.4, 1.2], 
                opacity: 1,
                rotate: [0, 15, -15, 10, -10, 0],
                y: [0, -10, 0]
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ 
                type: 'spring', 
                stiffness: 200,
                rotate: { duration: 0.6, repeat: 3 },
                y: { duration: 0.4, repeat: 5, repeatType: 'reverse' }
              }}
              className="absolute -left-16 top-12 text-6xl"
              style={{ filter: 'drop-shadow(0 4px 8px rgba(34, 197, 94, 0.3))' }}
            >
              😄
            </motion.div>
          )}
        </AnimatePresence>

        {/* Thinking emoji when typing */}
        <AnimatePresence>
          {state === 'typing' && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute -right-12 top-8 text-4xl"
            >
              🤔
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Message bubble */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="mt-8 relative"
          >
            {/* Speech bubble tail */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white rotate-45 shadow-lg" />
            
            <motion.div 
              className="relative bg-white rounded-2xl px-6 py-4 shadow-2xl max-w-xs border-2 border-violet-200"
              animate={{
                boxShadow: state === 'success' 
                  ? ['0 10px 30px rgba(139, 92, 246, 0.3)', '0 10px 40px rgba(34, 197, 94, 0.4)', '0 10px 30px rgba(139, 92, 246, 0.3)']
                  : state === 'sad'
                  ? ['0 10px 30px rgba(239, 68, 68, 0.3)', '0 10px 40px rgba(239, 68, 68, 0.4)', '0 10px 30px rgba(239, 68, 68, 0.3)']
                  : '0 10px 30px rgba(139, 92, 246, 0.2)'
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <p className="text-slate-700 font-semibold text-sm text-center leading-relaxed">
                {message}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confetti on success */}
      <AnimatePresence>
        {state === 'success' && (
          <>
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0 }}
                animate={{
                  opacity: 0,
                  y: Math.random() * -150 - 50,
                  x: (Math.random() - 0.5) * 300,
                  rotate: Math.random() * 720,
                  scale: 0,
                }}
                transition={{ duration: 1.5, delay: i * 0.05, ease: 'easeOut' }}
                className="absolute top-0 left-1/2 pointer-events-none"
                style={{
                  width: Math.random() * 8 + 6 + 'px',
                  height: Math.random() * 8 + 6 + 'px',
                  backgroundColor: ['#f59e0b', '#ec4899', '#8b5cf6', '#10b981', '#3b82f6', '#f43f5e'][i % 6],
                  borderRadius: i % 3 === 0 ? '50%' : '0%',
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CartoonMouse;
