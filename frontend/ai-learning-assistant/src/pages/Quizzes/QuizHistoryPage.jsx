import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brain, Trash2, Play, Trophy, Target } from 'lucide-react';
import progressService from '../../services/progressService';
import quizService from '../../services/quizService';
import Loader from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import toast from 'react-hot-toast';
import moment from 'moment';

const QuizHistoryPage = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadQuizHistory = async () => {
      try {
        console.log('📊 Loading quiz history from dashboard');
        const response = await progressService.getDashboard();
        console.log('✅ Dashboard data:', response);
        
        const dashboardData = response?.data || response;
        const recentQuizzes = dashboardData?.recentActivity?.quizzes || [];
        
        console.log('✅ Recent quizzes:', recentQuizzes);
        setQuizzes(Array.isArray(recentQuizzes) ? recentQuizzes : []);
      } catch (error) {
        console.error('❌ Failed to load quiz history:', error);
        toast.error('Failed to load quiz history');
        setQuizzes([]);
      } finally {
        setLoading(false);
      }
    };

    loadQuizHistory();
  }, []);

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30';
    if (score >= 70) return 'text-blue-600 bg-blue-50 dark:bg-blue-900/30';
    if (score >= 50) return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/30';
    return 'text-orange-600 bg-orange-50 dark:bg-orange-900/30';
  };

  const getPerformanceIcon = (score) => {
    if (score >= 90) return <Trophy size={16} className="text-emerald-500" />;
    if (score >= 70) return <Target size={16} className="text-blue-500" />;
    return <Brain size={16} className="text-orange-500" />;
  };

  const handleDelete = async (quizId, e) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this quiz? This action cannot be undone.')) {
      return;
    }

    try {
      console.log('🗑️ Deleting quiz:', quizId);
      await quizService.deleteQuiz(quizId);
      
      // Remove from local state
      setQuizzes(prev => prev.filter(q => q._id !== quizId));
      toast.success('Quiz deleted successfully');
    } catch (error) {
      console.error('❌ Failed to delete quiz:', error);
      toast.error(error?.message || 'Failed to delete quiz');
    }
  };

  if (loading) return <Loader text="Loading quiz history..." />;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Quiz History</h1>
        <p className="text-slate-400 text-sm mt-1">
          {quizzes.length} {quizzes.length === 1 ? 'quiz' : 'quizzes'} attempted
        </p>
      </div>

      {quizzes.length === 0 ? (
        <EmptyState
          icon={<Brain size={36} className="text-violet-400" />}
          title="No quizzes attempted yet"
          description="Generate and take quizzes from your documents to track your progress."
          action={
            <button 
              onClick={() => navigate('/documents')} 
              className="px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl font-semibold text-sm shadow-lg"
            >
              Go to Documents
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quizzes.map((quiz, i) => {
            // Fix: Ensure score is properly extracted
            const score = quiz?.score ?? 0;
            const totalQuestions = quiz?.totalQuestions ?? 0;
            const isCompleted = quiz?.completedAt !== null && quiz?.completedAt !== undefined;
            const documentTitle = quiz?.documentId?.title || quiz?.title || 'Quiz';

            console.log('🎯 Quiz card data:', { 
              id: quiz._id, 
              score, 
              totalQuestions, 
              isCompleted,
              rawQuiz: quiz 
            });

            return (
              <motion.div
                key={quiz._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden hover:shadow-lg hover:border-violet-200 transition-all"
              >
                <div className="h-1.5 bg-gradient-to-r from-pink-500 to-rose-500" />
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-pink-100 dark:bg-pink-900/40 flex items-center justify-center flex-shrink-0">
                      <Brain size={18} className="text-pink-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm truncate">
                        {documentTitle}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {isCompleted ? moment(quiz.completedAt).fromNow() : moment(quiz.createdAt).fromNow()}
                      </p>
                    </div>
                    <button
                      onClick={(e) => handleDelete(quiz._id, e)}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                      title="Delete quiz"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {isCompleted ? (
                    <>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${getScoreColor(score)}`}>
                          {getPerformanceIcon(score)}
                          <span className="text-sm font-bold">{score}%</span>
                        </div>
                        <div className="text-xs text-slate-500">
                          <span className="font-semibold">{totalQuestions}</span> questions
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => navigate(`/quizzes/${quiz._id}/results`)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold rounded-xl text-sm shadow-md shadow-pink-500/20"
                      >
                        <Trophy size={13} /> View Results
                      </motion.button>
                    </>
                  ) : (
                    <>
                      <div className="mb-4">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700">
                          <span className="text-xs text-slate-500 dark:text-slate-400">Not completed</span>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => navigate(`/quizzes/${quiz._id}`)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-xl text-sm shadow-md shadow-violet-500/20"
                      >
                        <Play size={13} /> Continue Quiz
                      </motion.button>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default QuizHistoryPage;
