import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Trash2, Play, Star, ChevronRight } from 'lucide-react';
import flashcardService from '../../services/flashcardService';
import Loader from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import toast from 'react-hot-toast';
import moment from 'moment';

const FlashcardsListPage = () => {
  const [sets, setSets] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    flashcardService.getAllFlashcardSets()
      .then(data => {
        const d = data?.data || data || [];
        setSets(Array.isArray(d) ? d : []);
      })
      .catch(() => toast.error('Failed to load flashcard sets'))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    try {
      await flashcardService.deleteFlashcardSet(id);
      setSets(prev => prev.filter(s => s._id !== id));
      toast.success('Flashcard set deleted');
    } catch {
      toast.error('Failed to delete set');
    }
  };

  if (loading) return <Loader text="Loading flashcard sets..." />;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">My Flashcards</h1>
        <p className="text-slate-400 text-sm mt-1">{sets.length} study {sets.length === 1 ? 'set' : 'sets'}</p>
      </div>

      {sets.length === 0 ? (
        <EmptyState
          icon={<BookOpen size={36} className="text-violet-400" />}
          title="No flashcard sets yet"
          description="Generate flashcards from your documents to start studying."
          action={
            <button onClick={() => navigate('/documents')} className="px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl font-semibold text-sm shadow-lg">
              Go to Documents
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sets.map((set, i) => {
            // Handle both populated (object) and non-populated (string) documentId
            const docId = typeof set?.documentId === 'object' 
              ? set?.documentId?._id 
              : set?.documentId || set?.document?._id || set?._id;
            const cardCount = set?.cards?.length || set?.totalCards || 0;
            const starredCount = set?.cards?.filter(c => c.starred)?.length || 0;

            return (
              <motion.div
                key={set._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden cursor-pointer hover:shadow-lg hover:border-violet-200 transition-all"
                onClick={() => navigate(`/documents/${docId}/flashcards`)}
              >
                <div className="h-1.5 bg-gradient-to-r from-violet-500 to-indigo-500" />
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center flex-shrink-0">
                      <BookOpen size={18} className="text-violet-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm truncate">
                        {set?.documentId?.title || set?.title || set?.documentTitle || set?.document?.title || 'Flashcard Set'}
                      </h3>
                      <p className="text-xs text-slate-400">{moment(set.createdAt).fromNow()}</p>
                    </div>
                    <button
                      onClick={e => handleDelete(set._id, e)}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <BookOpen size={12} className="text-violet-500" />
                      <span><strong>{cardCount}</strong> cards</span>
                    </div>
                    {starredCount > 0 && (
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Star size={12} className="text-yellow-400 fill-yellow-400" />
                        <span>{starredCount} starred</span>
                      </div>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={e => { e.stopPropagation(); navigate(`/documents/${docId}/flashcards`); }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-xl text-sm shadow-md shadow-violet-500/20"
                  >
                    <Play size={13} /> Study Now
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FlashcardsListPage;