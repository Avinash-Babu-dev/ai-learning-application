import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Brain, Loader2, AlertCircle } from 'lucide-react';
import aiService from '../../services/aiService';
import toast from 'react-hot-toast';

const Quiz = () => {
  const { documentId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!documentId) {
      console.error('❌ No document ID provided');
      navigate('/documents');
      return;
    }

    console.log('🎯 Quiz component mounted for document:', documentId);
    generateQuizForDocument();
  }, [documentId]);

  const generateQuizForDocument = async () => {
    setGenerating(true);
    setLoading(true);
    setError(null);

    try {
      console.log('📝 Generating quiz for document:', documentId);
      
      const response = await aiService.generateQuiz(documentId, { numQuestions: 10 });
      console.log('✅ Quiz generation response:', response);
      
      const quiz = response?.data;
      const quizId = quiz?._id;
      
      console.log('✅ Quiz ID:', quizId);
      
      if (!quizId) {
        throw new Error('Quiz generated but no ID received');
      }
      
      // Navigate to the quiz take page
      console.log('✅ Navigating to quiz take page:', quizId);
      toast.success('Quiz generated successfully!');
      navigate(`/quizzes/${quizId}`, { replace: true });
      
    } catch (err) {
      console.error('❌ Failed to generate quiz:', err);
      setError(err?.message || 'Failed to generate quiz');
      toast.error(err?.message || 'Failed to generate quiz');
    } finally {
      setGenerating(false);
      setLoading(false);
    }
  };

  if (loading || generating) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-violet-200 border-t-violet-600 rounded-full mx-auto mb-4"
          />
          <div className="flex items-center gap-2 justify-center mb-2">
            <Brain size={20} className="text-violet-600" />
            <p className="text-slate-700 dark:text-slate-200 font-bold text-lg">Generating Quiz...</p>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Creating questions from your document
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 p-6">
        <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={32} className="text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
            Quiz Generation Failed
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            {error}
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/documents')}
              className="flex-1 px-4 py-2.5 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
            >
              <ArrowLeft size={16} className="inline mr-2" />
              Back to Documents
            </button>
            <button
              onClick={generateQuizForDocument}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <Loader2 size={32} className="animate-spin text-violet-600 mx-auto mb-4" />
        <p className="text-slate-600 dark:text-slate-400">Loading quiz...</p>
      </div>
    </div>
  );
};

export default Quiz;
