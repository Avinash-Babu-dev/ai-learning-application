import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { useQuiz } from '../../context/QuizContext';
import quizService from '../../services/quizService';
import ProgressBar from '../../components/common/ProgressBar';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';

const QuizTakePage = () => {
  // ✅ ALL HOOKS FIRST - BEFORE ANY RETURNS
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { currentQuiz, startQuiz, completeQuiz, timeLeft, setTimeLeft } = useQuiz();
  
  // Local state for quiz interaction
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  console.log('🎯 QUIZ TAKE PAGE RENDER');
  console.log('🎯 Quiz ID:', quizId);
  console.log('🎯 Current Quiz:', currentQuiz);
  console.log('🎯 Current Question Index:', currentQuestionIndex);
  console.log('🎯 Loading:', loading);
  console.log('🎯 Questions:', currentQuiz?.questions);
  console.log('🎯 Selected Option:', selectedOption);
  console.log('🎯 Answers:', answers);

  // ✅ HOOK 1: Load quiz on mount
  useEffect(() => {
    if (!quizId) {
      console.error('❌ No quiz ID provided');
      navigate('/documents');
      return;
    }
    
    console.log('📚 LOADING QUIZ');
    console.log('📚 Quiz ID:', quizId);
    
    const loadQuiz = async () => {
      try {
        const response = await quizService.getQuizById(quizId);
        
        console.log('✅ QUIZ LOADED');
        console.log('✅ Full response:', response);
        
        // Backend returns: { success: true, data: quiz }
        // Quiz has: { _id, title, questions: [...], totalQuestions, ... }
        const quiz = response?.data;
        
        console.log('✅ Quiz object:', quiz);
        console.log('✅ Questions:', quiz?.questions);
        console.log('✅ Questions length:', quiz?.questions?.length);
        
        if (!quiz) {
          console.error('❌ No quiz in response');
          toast.error('Quiz not found. It may not have been generated yet.');
          navigate('/documents');
          return;
        }
        
        if (!quiz.questions || !Array.isArray(quiz.questions) || quiz.questions.length === 0) {
          console.error('❌ No questions in quiz');
          console.error('❌ Questions value:', quiz.questions);
          toast.error('Quiz has no questions. Please regenerate the quiz.');
          navigate('/documents');
          return;
        }
        
        console.log('✅ Starting quiz with', quiz.questions.length, 'questions');
        startQuiz(quiz);
        
      } catch (err) {
        console.error('❌ LOAD QUIZ FAILED:', err);
        console.error('❌ Error response:', err?.response);
        console.error('❌ Error data:', err?.response?.data);
        
        // Better error handling for 404
        if (err?.response?.status === 404 || err?.statusCode === 404 || err?.error?.includes('not found')) {
          toast.error('Quiz not found. Please generate a quiz first from the document page.');
        } else {
          toast.error(err?.message || err?.error || 'Failed to load quiz');
        }
        navigate('/documents');
      } finally {
        setLoading(false);
      }
    };
    
    loadQuiz();
  }, [quizId, navigate, startQuiz]);

  // ✅ HOOK 2: Timer
  useEffect(() => {
    if (!currentQuiz || timeLeft === null || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(t);
  }, [currentQuiz, timeLeft, setTimeLeft]);

  // ✅ HOOK 3: Debug - Log when currentQuestionIndex changes
  useEffect(() => {
    console.log('🔄 Current question index changed to:', currentQuestionIndex);
    // Load previously selected answer when navigating back
    if (answers[currentQuestionIndex]) {
      setSelectedOption(answers[currentQuestionIndex].selected);
      console.log('✅ Restored previous answer:', answers[currentQuestionIndex].selected);
    } else {
      setSelectedOption(null);
    }
  }, [currentQuestionIndex, answers]);

  // ✅ ALL HOOKS ABOVE - NOW SAFE TO RETURN

  const formatTime = (s) => {
    const m = Math.floor((s || 0) / 60);
    const sec = (s || 0) % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (option) => {
    console.log('🎯 Option selected:', option);
    console.log('🎯 Current question index:', currentQuestionIndex);
    
    const questions = currentQuiz?.questions || [];
    const currentQuestion = questions[currentQuestionIndex];
    
    if (!currentQuestion) {
      console.error('❌ No current question found');
      return;
    }
    
    // Set selected option to show feedback
    setSelectedOption(option);
    
    // Check if correct
    const correctAnswer = currentQuestion.correctAnswer || currentQuestion.correct_answer;
    const isCorrect = option === correctAnswer;
    
    console.log('✅ Correct answer:', correctAnswer);
    console.log('✅ Is correct:', isCorrect);
    
    // Save answer to local state
    setAnswers(prev => {
      const updated = [...prev];
      updated[currentQuestionIndex] = {
        selected: option,
        correct: isCorrect
      };
      console.log('✅ Answer saved:', updated[currentQuestionIndex]);
      return updated;
    });
  };

  const handleNext = () => {
    console.log('➡️ Next button clicked');
    
    if (selectedOption === null) {
      console.log('⚠️ No option selected');
      toast.error('Please select an answer');
      return;
    }
    
    const questions = currentQuiz?.questions || [];
    
    // Update score if answer is correct
    if (answers[currentQuestionIndex]?.correct) {
      setScore(prev => {
        const newScore = prev + 1;
        console.log('✅ Score updated:', newScore);
        return newScore;
      });
    }
    
    // Move to next question or complete quiz
    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      console.log('✅ Moving to question:', nextIndex);
      setCurrentQuestionIndex(nextIndex);
      
      // Load previously selected answer if exists
      if (answers[nextIndex]) {
        setSelectedOption(answers[nextIndex].selected);
      } else {
        setSelectedOption(null);
      }
    } else {
      console.log('🏁 Quiz completed!');
      setQuizCompleted(true);
    }
  };

  const handlePrevious = () => {
    console.log('⬅️ Previous button clicked');
    
    if (currentQuestionIndex === 0) {
      console.log('⚠️ Already at first question');
      return;
    }
    
    const prevIndex = currentQuestionIndex - 1;
    console.log('✅ Moving to question:', prevIndex);
    setCurrentQuestionIndex(prevIndex);
    
    // Load previously selected answer
    if (answers[prevIndex]) {
      setSelectedOption(answers[prevIndex].selected);
    } else {
      setSelectedOption(null);
    }
  };

  const handleSubmitQuiz = async () => {
    console.log('📤 Submitting quiz');
    setSubmitting(true);
    
    try {
      // Calculate final score
      const correctCount = answers.filter(a => a?.correct).length;
      const finalScore = Math.round((correctCount / answers.length) * 100);
      
      console.log('✅ Correct answers:', correctCount);
      console.log('✅ Final score:', finalScore);
      
      // Prepare payload for backend
      const payload = answers.map((answer, index) => ({
        questionIndex: index,
        selectedAnswer: answer?.selected || ''
      }));
      
      console.log('📤 Submitting payload:', payload);
      
      const result = await quizService.submitQuiz(quizId, payload);
      completeQuiz(result?.data || result);
      
      toast.success('Quiz submitted successfully!');
      navigate(`/quizzes/${quizId}/results`);
    } catch (err) {
      console.error('❌ Submit failed:', err);
      toast.error(err?.message || 'Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  const getPerformanceLevel = (percentage) => {
    if (percentage >= 90) return { label: 'Excellent Mastery', color: 'text-emerald-600', icon: '🏆' };
    if (percentage >= 70) return { label: 'Strong Understanding', color: 'text-blue-600', icon: '🎉' };
    if (percentage >= 50) return { label: 'Average Understanding', color: 'text-yellow-600', icon: '👍' };
    return { label: 'Needs Revision', color: 'text-orange-600', icon: '📚' };
  };

  // Early returns AFTER all hooks
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader text="Loading quiz..." />
      </div>
    );
  }
  
  if (!currentQuiz) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-slate-600 dark:text-slate-400">Quiz not found</p>
          <button 
            onClick={() => navigate('/documents')}
            className="mt-4 px-4 py-2 bg-violet-600 text-white rounded-xl"
          >
            Back to Documents
          </button>
        </div>
      </div>
    );
  }

  const questions = currentQuiz?.questions || [];
  
  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-slate-600 dark:text-slate-400">No questions available</p>
          <button 
            onClick={() => navigate('/documents')}
            className="mt-4 px-4 py-2 bg-violet-600 text-white rounded-xl"
          >
            Back to Documents
          </button>
        </div>
      </div>
    );
  }

  // Quiz completion screen
  if (quizCompleted) {
    const correctCount = answers.filter(a => a?.correct).length;
    const percentage = Math.round((correctCount / questions.length) * 100);
    const performance = getPerformanceLevel(percentage);
    
    return (
      <div className="p-6 max-w-xl mx-auto">
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/40 dark:to-indigo-900/40 flex items-center justify-center border-4 border-violet-200 dark:border-violet-700"
          >
            <div className="text-center">
              <p className="text-4xl font-bold text-violet-700 dark:text-violet-300">{percentage}%</p>
              <p className="text-xs text-slate-400">Score</p>
            </div>
          </motion.div>
          
          <p className="text-4xl mb-2">{performance.icon}</p>
          <h2 className={`text-2xl font-bold ${performance.color} mb-2`}>{performance.label}</h2>
          <p className="text-slate-500 dark:text-slate-400">You scored {percentage}% on this quiz</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-slate-700 dark:text-slate-200">{questions.length}</p>
            <p className="text-xs text-slate-400">Total</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/30 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{correctCount}</p>
            <p className="text-xs text-slate-400">Correct</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/30 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-red-500">{questions.length - correctCount}</p>
            <p className="text-xs text-slate-400">Wrong</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate('/documents')}
            className="flex-1 px-4 py-3 border-2 border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 font-bold rounded-xl hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all"
          >
            Back to Documents
          </button>
          <button
            onClick={handleSubmitQuiz}
            disabled={submitting}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg disabled:opacity-50 transition-all"
          >
            {submitting ? 'Submitting...' : 'Submit & View Results'}
          </button>
        </div>
      </div>
    );
  }
  
  // Safe access to current question using local state
  const currentQuestion = questions?.[currentQuestionIndex];
  
  // Additional safety check
  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader text="Loading question..." />
      </div>
    );
  }
  
  const answeredCount = answers.filter(a => a !== undefined).length;

  const optionColors = (opt) => {
    if (selectedOption === null) return 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20 text-slate-700 dark:text-slate-200 transition-all duration-300';
    const correct = currentQuestion?.correctAnswer || currentQuestion?.correct_answer;
    if (opt === correct) return 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-400 text-emerald-700 dark:text-emerald-300 transition-all duration-300';
    if (opt === selectedOption) return 'bg-red-50 dark:bg-red-900/30 border-red-400 text-red-700 dark:text-red-300 transition-all duration-300';
    return 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 opacity-50 transition-all duration-300';
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => navigate('/documents')} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-all">
          <ArrowLeft size={18} />
        </button>
        <div className="text-center">
          <p className="text-sm font-bold text-slate-700 dark:text-white">Question {currentQuestionIndex + 1} of {questions.length}</p>
          <p className="text-xs text-slate-400">{answeredCount} answered</p>
        </div>
        {timeLeft !== null && (
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold
            ${timeLeft < 60 ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
            <Clock size={14} />
            {formatTime(timeLeft)}
          </div>
        )}
      </div>

      {/* Progress */}
      <div className="mb-8">
        <ProgressBar value={answeredCount} max={questions.length} color="violet" size="sm" />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="space-y-4"
        >
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-violet-600 font-bold text-xs">{currentQuestionIndex + 1}</span>
              </div>
              <p className="text-slate-800 dark:text-white font-semibold text-base leading-relaxed">
                {currentQuestion?.question || currentQuestion?.text || currentQuestion?.questionText || 'Question text'}
              </p>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {(currentQuestion?.options || currentQuestion?.choices || []).length === 0 ? (
              <div className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <p className="text-slate-500 dark:text-slate-400 text-sm">No options available for this question</p>
              </div>
            ) : (
              (currentQuestion?.options || currentQuestion?.choices || []).map((opt, i) => {
                const optText = typeof opt === 'string' ? opt : opt?.text || opt?.option || opt;
                const correct = currentQuestion?.correctAnswer || currentQuestion?.correct_answer;
                const isCorrect = selectedOption && optText === correct;
                const isWrong = selectedOption && optText === selectedOption && optText !== correct;

                return (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                    whileHover={{ scale: selectedOption !== null ? 1 : 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleOptionSelect(optText)}
                    disabled={selectedOption !== null}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left font-medium text-sm ${optionColors(optText)}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors duration-300">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1">{optText}</span>
                    <AnimatePresence>
                      {isCorrect && (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        >
                          <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                        </motion.div>
                      )}
                      {isWrong && (
                        <motion.div
                          initial={{ scale: 0, rotate: 180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        >
                          <XCircle size={16} className="text-red-500 flex-shrink-0" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })
            )}
          </div>

          {/* Explanation on reveal */}
          <AnimatePresence>
            {selectedOption && (currentQuestion?.explanation || currentQuestion?.explanation_text) && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 overflow-hidden"
              >
                <div className="flex items-start gap-2">
                  <HelpCircle size={15} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-blue-700 dark:text-blue-300">{currentQuestion.explanation || currentQuestion.explanation_text}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        <button 
          onClick={handlePrevious} 
          disabled={currentQuestionIndex === 0}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
        >
          <ArrowLeft size={14} /> Previous
        </button>

        {currentQuestionIndex === questions.length - 1 ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleNext}
            disabled={selectedOption === null}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/25 text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Finish Quiz
            <CheckCircle size={15} />
          </motion.button>
        ) : (
          <button 
            onClick={handleNext}
            disabled={selectedOption === null}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next <ArrowRight size={14} />
          </button>
        )}
      </div>

      {/* Help text */}
      {selectedOption === null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mt-4"
        >
          <p className="text-xs text-slate-400">
            Select an answer to continue
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default QuizTakePage;