import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GripVertical, Maximize2, Minimize2, X } from 'lucide-react';
import ChatArea from './ChatArea';

const DraggableChatArea = ({ documentId, documentTitle, onClose }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ width: 500, height: 600 });
  const dragConstraintsRef = useRef(null);

  // Default position (bottom right corner)
  useEffect(() => {
    const defaultX = window.innerWidth - 520;
    const defaultY = window.innerHeight - 620;
    setPosition({ x: Math.max(0, defaultX), y: Math.max(0, defaultY) });
  }, []);

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleMaximize = () => {
    setIsMaximized(!isMaximized);
  };

  const chatStyle = isMaximized
    ? { width: '100vw', height: '100vh', x: 0, y: 0 }
    : isMinimized
    ? { width: size.width, height: 60 }
    : { width: size.width, height: size.height };

  return (
    <>
      {/* Drag constraints container */}
      <div ref={dragConstraintsRef} className="fixed inset-0 pointer-events-none" />

      {/* Draggable Chat Window */}
      <motion.div
        drag={!isMaximized}
        dragMomentum={false}
        dragConstraints={dragConstraintsRef}
        dragElastic={0}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          ...chatStyle,
          x: isMaximized ? 0 : position.x,
          y: isMaximized ? 0 : position.y
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        onDragEnd={(e, info) => {
          if (!isMaximized) {
            setPosition({ x: info.point.x, y: info.point.y });
          }
        }}
        className={`${
          isMaximized ? 'fixed inset-0 z-50' : 'fixed z-50'
        } bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col`}
        style={{
          minWidth: isMaximized ? '100vw' : '400px',
          minHeight: isMinimized ? '60px' : '400px',
          maxWidth: isMaximized ? '100vw' : '800px',
          maxHeight: isMaximized ? '100vh' : '80vh',
        }}
      >
        {/* Draggable Header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white cursor-move select-none">
          <GripVertical size={16} className="text-white/60" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold truncate">AI Study Assistant</p>
            <p className="text-xs text-white/70 truncate">{documentTitle || 'Chat'}</p>
          </div>
          
          {/* Window Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={handleMinimize}
              className="w-7 h-7 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
              title={isMinimized ? 'Restore' : 'Minimize'}
            >
              <Minimize2 size={14} />
            </button>
            <button
              onClick={handleMaximize}
              className="w-7 h-7 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
              title={isMaximized ? 'Restore' : 'Maximize'}
            >
              <Maximize2 size={14} />
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-lg hover:bg-red-500 flex items-center justify-center transition-colors"
                title="Close"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Chat Content */}
        {!isMinimized && (
          <div className="flex-1 overflow-hidden">
            <ChatArea documentId={documentId} documentTitle={documentTitle} />
          </div>
        )}
      </motion.div>
    </>
  );
};

export default DraggableChatArea;
