import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Trophy, RotateCcw, ArrowLeft, Target, Award, TrendingUp, Calendar } from 'lucide-react';
import quizService from '../../services/quizService';
import studyPlanService from '../../services/studyPlanService';
import { useQuiz } from '../../context/QuizContext';
import ProgressBar from '../../components/common/ProgressBar';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';

const QuizResultPage = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { currentQuiz, results: contextResults, resetQuiz } = useQuiz();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generatingPlan, setGeneratingPlan] = useState(false);

  const handleGenerateStudyPlan = async () => {
    try {
      setGeneratingPlan(true);
      const quizData = results?.quiz || results;
      const documentId = quizData?.documentId?._id || quizData?.documentId || currentQuiz?.documentId;
      
      if (!documentId) {
        toast.error('Document ID not found');
        return;
      }

      toast.loading('Generating your personalized study plan...', { id: 'study-plan' });
      
      await studyPlanService.generateStudyPlan(documentId, quizId);
      
      toast.success('Study plan generated! 🎉', { id: 'study-plan' });
      navigate('/study-plans');
    } catch (error) {
      console.error('Failed to generate study plan:', error);
      toast.error(error?.error || 'Failed to generate study plan', { id: 'study-plan' });
    } finally {
      setGeneratingPlan(false);
    }
  };

  useEffect(() => {
    const loadResults = async () => {
      try {
        // First check if we have results from context (just submitted quiz)
        if (contextResults) {
          console.log('✅ Using context results:', contextResults);
          setResults(contextResults);
          setLoading(false);
          return;
        }

        // Otherwise fetch from API
        console.log('📊 Fetching quiz results for:', quizId);
        const response = await quizService.getQuizResults(quizId);
        console.log('✅ Quiz results response:', response);
        
        // Backend returns: { success: true, data: { quiz: {...}, results: [...] } }
        const data = response?.data || response;
        console.log('✅ Extracted data:', data);
        
        setResults(data);
      } catch (error) {
        console.error('❌ Failed to fetch results:', error);
        toast.error('Failed to fetch results');
      } finally {
        setLoading(false);
      }
    };

    loadResults();
  }, [quizId, contextResults]);

  if (loading) return <Loader text="Loading results..." />;
  if (!results) return (
    <div className="text-center p-12">
      <p className="text-slate-400">No results found.</p>
      <button onClick={() => navigate('/documents')} className="mt-4 px-5 py-2 bg-violet-600 text-white rounded-xl font-semibold text-sm">Back to Documents</button>
    </div>
  );

  // Extract score from nested structure
  // Backend returns: { data: { quiz: { score, correctAnswers, totalQuestions }, results: [...] } }
  const quizData = results?.quiz || results;
  const score = quizData?.score ?? results?.score ?? results?.percentage ?? results?.percentageScore ?? 0;
  const correct = quizData?.correctAnswers ?? results?.correctAnswers ?? results?.correct ?? 0;
  const total = quizData?.totalQuestions ?? results?.totalQuestions ?? results?.total ?? currentQuiz?.questions?.length ?? 10;
  const incorrect = total - correct;

  console.log('🎯 Score calculation:', { 
    quizData, 
    score, 
    correct, 
    total, 
    rawResults: results 
  });

  const getGrade = (s) => {
    if (s >= 90) return { 
      label: 'Excellent Mastery!', 
      color: 'text-emerald-500', 
      icon: '🏆',
      feedback: 'Outstanding performance! You have excellent understanding of the material.',
      level: 'Expert',
      suggestion: 'You\'re ready to teach others! Consider reviewing advanced topics.'
    };
    if (s >= 75) return { 
      label: 'Strong Understanding!', 
      color: 'text-indigo-500', 
      icon: '🎉',
      feedback: 'Great job! You have a solid grasp of most concepts.',
      level: 'Advanced',
      suggestion: 'Focus on the questions you missed to achieve mastery.'
    };
    if (s >= 60) return { 
      label: 'Moderate Understanding', 
      color: 'text-blue-500', 
      icon: '👍',
      feedback: 'Good effort! You understand the basics but need more practice.',
      level: 'Intermediate',
      suggestion: 'Review the material and try the quiz again to improve your score.'
    };
    return { 
      label: 'Needs Revision', 
      color: 'text-orange-500', 
      icon: '💪',
      feedback: 'Keep practicing! This topic requires more study and review.',
      level: 'Beginner',
      suggestion: 'Go back to the study material and focus on understanding key concepts.'
    };
  };

  const grade = getGrade(score);

  // Calculate confidence indicator
  const getConfidence = (s) => {
    if (s >= 90) return { level: 'Very High', color: 'bg-emerald-500', width: '100%' };
    if (s >= 75) return { level: 'High', color: 'bg-indigo-500', width: '80%' };
    if (s >= 60) return { level: 'Moderate', color: 'bg-blue-500', width: '60%' };
    return { level: 'Low', color: 'bg-orange-500', width: '40%' };
  };

  const confidence = getConfidence(score);

  return (
    <div className="p-6 max-w-xl mx-auto">
      <button onClick={() => navigate('/documents')} className="flex items-center gap-2 text-slate-500 hover:text-slate-700 text-sm font-semibold mb-8">
        <ArrowLeft size={15} /> Back to Documents
      </button>

      {/* Score Circle */}
      <div className="text-center mb-10">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 12, delay: 0.1 }}
          className="inline-flex items-center justify-center w-36 h-36 rounded-full bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/40 dark:to-indigo-900/40 border-4 border-violet-200 dark:border-violet-700 mb-6 relative"
        >
          <div className="text-center">
            <p className="text-4xl font-bold text-violet-700 dark:text-violet-300">{Math.round(score)}%</p>
            <p className="text-xs text-slate-400 font-medium">Score</p>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <p className="text-4xl mb-2">{grade.icon}</p>
          <h2 className={`text-2xl font-bold ${grade.color}`}>{grade.label}</h2>
          <p className="text-slate-400 text-sm mt-1">You scored {Math.round(score)}% on this quiz</p>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-3 gap-3 mb-8"
      >
        {[
          { icon: Target, label: 'Total', value: total, color: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-700 dark:text-slate-200' },
          { icon: CheckCircle, label: 'Correct', value: correct, color: 'bg-emerald-50 dark:bg-emerald-900/30', text: 'text-emerald-600' },
          { icon: XCircle, label: 'Wrong', value: incorrect, color: 'bg-red-50 dark:bg-red-900/30', text: 'text-red-500' },
        ].map(({ icon: Icon, label, value, color, text }) => (
          <div key={label} className={`${color} rounded-2xl p-4 text-center`}>
            <Icon size={18} className={`${text} mx-auto mb-2`} />
            <p className={`text-2xl font-bold ${text}`}>{value}</p>
            <p className="text-xs text-slate-400">{label}</p>
          </div>
        ))}
      </motion.div>

      {/* Progress */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 mb-6"
      >
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3 flex items-center gap-2">
          <Award size={15} className="text-violet-500" /> Performance Breakdown
        </p>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs text-slate-500 mb-1.5">
              <span>Accuracy</span>
              <span className="font-semibold">{Math.round(score)}%</span>
            </div>
            <ProgressBar value={score} max={100} color={score >= 70 ? 'emerald' : 'orange'} size="md" />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-500 mb-1.5">
              <span>Correct answers</span>
              <span className="font-semibold">{correct}/{total}</span>
            </div>
            <ProgressBar value={correct} max={total} color="violet" size="md" />
          </div>
        </div>
      </motion.div>

      {/* AI Learning Feedback */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-900/20 dark:to-indigo-900/20 rounded-2xl border border-violet-100 dark:border-violet-800 p-5 mb-6"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center">
            <TrendingUp size={16} className="text-violet-600 dark:text-violet-400" />
          </div>
          <h3 className="font-bold text-slate-800 dark:text-white">Learning Analysis</h3>
        </div>

        <div className="space-y-4">
          {/* Concept Grip Level */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Concept Grip Level</p>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                score >= 75 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 
                'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
              }`}>
                {grade.level}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">{grade.feedback}</p>
          </div>

          {/* Confidence Indicator */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Confidence Indicator</p>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{confidence.level}</span>
            </div>
            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: confidence.width }}
                transition={{ duration: 1, delay: 0.8 }}
                className={`h-full ${confidence.color} rounded-full`}
              />
            </div>
          </div>

          {/* Improvement Suggestion */}
          <div className="bg-white/50 dark:bg-slate-800/50 rounded-xl p-3 border border-violet-100 dark:border-violet-800/50">
            <p className="text-xs font-semibold text-violet-700 dark:text-violet-400 mb-1 flex items-center gap-1">
              <Target size={12} /> Recommended Next Steps
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">{grade.suggestion}</p>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <div className="space-y-3">
        {/* Generate Study Plan Button */}
        <motion.button
          whileHover={{ scale: generatingPlan ? 1 : 1.02 }}
          whileTap={{ scale: generatingPlan ? 1 : 0.97 }}
          onClick={handleGenerateStudyPlan}
          disabled={generatingPlan}
          className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-emerald-500/25 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {generatingPlan ? (
            <>
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Generating...
            </>
          ) : (
            <>
              <Calendar size={15} /> Generate Study Plan
            </>
          )}
        </motion.button>

        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => { resetQuiz(); navigate(`/quizzes/${quizId}`); }}
            className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 font-bold rounded-xl text-sm hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all"
          >
            <RotateCcw size={15} /> Retry
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/documents')}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-violet-500/25"
          >
            <TrendingUp size={15} /> Keep Learning
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default QuizResultPage;