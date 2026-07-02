import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, BookOpen, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import flashcardService from '../../services/flashcardService';
import FlashCard from '../../components/flashcards/FlashCard';
import ProgressBar from '../../components/common/ProgressBar';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';

const FlashcardPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cards, setCards] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [known, setKnown] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    console.log('🎴 LOADING FLASHCARDS');
    console.log('🎴 Document ID:', id);
    
    const loadFlashcards = async () => {
      try {
        const response = await flashcardService.getFlashcardsForDocument(id);
        
        console.log('✅ FLASHCARDS RESPONSE:', response);
        console.log('✅ Response structure:', JSON.stringify(response, null, 2));
        
        // Backend returns: { success: true, data: [flashcardSet1, flashcardSet2, ...] }
        // Each flashcard set has: { _id, cards: [{ question, answer, ... }] }
        const flashcardSets = response?.data || [];
        
        console.log('✅ Flashcard sets:', flashcardSets);
        console.log('✅ Number of sets:', flashcardSets.length);
        
        if (!Array.isArray(flashcardSets)) {
          console.error('❌ Flashcard sets is not an array:', flashcardSets);
          setCards([]);
          return;
        }
        
        // Extract all cards from all sets
        let allCards = [];
        flashcardSets.forEach((set, setIndex) => {
          console.log(`📦 Set ${setIndex + 1}:`, set);
          console.log(`📦 Set ${setIndex + 1} cards:`, set.cards);
          
          if (set.cards && Array.isArray(set.cards)) {
            allCards = [...allCards, ...set.cards];
          }
        });
        
        console.log('✅ Total cards extracted:', allCards.length);
        console.log('✅ First card:', allCards[0]);
        
        if (allCards.length > 0) {
          setCards(allCards);
          console.log('✅ Flashcards loaded:', allCards.length, 'cards');
        } else {
          console.warn('⚠️ No cards found in flashcard sets');
          setCards([]);
        }
        
      } catch (error) {
        console.error('❌ LOAD FLASHCARDS FAILED:', error);
        toast.error('Failed to load flashcards');
        setCards([]);
      } finally {
        setLoading(false);
      }
    };
    
    loadFlashcards();
  }, [id]);

  const goNext = () => {
    console.log('⏭️ Next card clicked');
    console.log('Current:', current, 'Total:', cards.length);
    
    if (current < cards.length - 1) {
      setDirection(1);
      setCurrent(prev => {
        const next = prev + 1;
        console.log('✅ Moving to card', next + 1);
        return next;
      });
    } else {
      console.log('🏁 Last card reached, completing session');
      setCompleted(true);
    }
  };

  const goPrev = () => {
    console.log('⏮️ Previous card clicked');
    
    if (current > 0) {
      setDirection(-1);
      setCurrent(prev => {
        const next = prev - 1;
        console.log('✅ Moving to card', next + 1);
        return next;
      });
    } else {
      console.log('⚠️ Already at first card');
    }
  };

  const markKnown = () => {
    console.log('✅ Marked as known');
    setKnown(k => k + 1);
    goNext();
  };

  const markHard = () => {
    console.log('❌ Marked as hard');
    goNext();
  };

  const handleStar = async (card) => {
    if (!card?._id) {
      console.error('❌ No card ID to star');
      return;
    }
    
    try {
      console.log('⭐ Toggling star for card:', card._id);
      await flashcardService.toggleStar(card._id);
      console.log('✅ Star toggled');
      
      // Update local state to reflect star change
      setCards(prevCards => 
        prevCards.map(c => 
          c._id === card._id 
            ? { ...c, isStarred: !c.isStarred } 
            : c
        )
      );
    } catch (error) {
      console.error('❌ Failed to toggle star:', error);
    }
  };

  const restart = () => {
    console.log('🔄 Restarting flashcard session');
    setCurrent(0);
    setCompleted(false);
    setKnown(0);
    setDirection(1);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader text="Loading flashcards..." />
      </div>
    );
  }
  
  if (!cards || cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen p-8 text-center">
        <BookOpen size={48} className="text-slate-300 mb-4" />
        <h2 className="text-xl font-bold text-slate-600 dark:text-slate-300 mb-2">No flashcards found</h2>
        <p className="text-slate-400 text-sm mb-4">Go back to the document and generate flashcards first.</p>
        <button 
          onClick={() => navigate('/documents')} 
          className="px-5 py-2.5 bg-violet-600 text-white rounded-xl font-semibold text-sm hover:bg-violet-700 transition-colors"
        >
          Go to Documents
        </button>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center h-screen p-8 text-center max-w-md mx-auto">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          transition={{ type: 'spring', damping: 12 }}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-6 shadow-2xl shadow-emerald-500/40"
        >
          <CheckCircle size={44} className="text-white" />
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-3xl font-bold text-slate-800 dark:text-white mb-2"
        >
          Session Complete!
        </motion.h2>
        <p className="text-slate-400 mb-2">You reviewed {cards.length} flashcards</p>
        <div className="flex items-center gap-6 my-6">
          <div className="text-center">
            <p className="text-3xl font-bold text-emerald-500">{known}</p>
            <p className="text-xs text-slate-400">Knew it</p>
          </div>
          <div className="w-px h-12 bg-slate-200 dark:bg-slate-700" />
          <div className="text-center">
            <p className="text-3xl font-bold text-rose-500">{cards.length - known}</p>
            <p className="text-xs text-slate-400">Needs work</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={restart} 
            className="px-5 py-2.5 bg-violet-600 text-white rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-violet-700 transition-colors"
          >
            <RotateCcw size={14} /> Review Again
          </button>
          <button 
            onClick={() => navigate('/documents')} 
            className="px-5 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => navigate('/documents')} className="flex items-center gap-2 text-slate-500 hover:text-slate-700 text-sm font-semibold">
          <ChevronLeft size={16} /> Back
        </button>
        <div className="text-center">
          <p className="text-sm font-bold text-slate-700 dark:text-white">{current + 1} / {cards.length}</p>
          <p className="text-xs text-slate-400">Flashcards</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-emerald-600 font-semibold">{known} known</p>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <ProgressBar value={current + 1} max={cards.length} color="violet" size="sm" />
      </div>

      {/* Card */}
      <AnimatePresence mode="wait">
        {cards[current] && (
          <motion.div
            key={current}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <FlashCard 
              card={cards[current]} 
              onStar={() => handleStar(cards[current])} 
              isStarred={cards[current]?.isStarred || false}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={goPrev}
          disabled={current === 0}
          className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
        >
          <ArrowLeft size={15} /> Previous
        </motion.button>

        <div className="flex gap-2">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={markHard}
            className="flex items-center gap-1.5 px-4 py-3 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-rose-600 font-semibold text-sm hover:bg-rose-100 transition-all"
          >
            <XCircle size={15} /> Hard
          </motion.button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={markKnown}
            className="flex items-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 font-semibold text-sm hover:bg-emerald-100 transition-all"
          >
            <CheckCircle size={15} /> Got it
          </motion.button>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={goNext}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-violet-500/25 hover:shadow-xl transition-all"
        >
          {current === cards.length - 1 ? 'Finish' : 'Next'} <ArrowRight size={15} />
        </motion.button>
      </div>
    </div>
  );
};

export default FlashcardPage;