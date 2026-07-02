import React, { createContext, useContext, useState } from 'react';

const QuizContext = createContext(null);

export const QuizProvider = ({ children }) => {
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [results, setResults] = useState(null);

  const startQuiz = (quiz) => {
    setCurrentQuiz(quiz);
    setCurrentQuestion(0);
    setAnswers({});
    setQuizStarted(true);
    setQuizCompleted(false);
    setResults(null);
    const questionCount = quiz?.questions?.length || 10;
    setTimeLeft(questionCount * 60);
  };

  const answerQuestion = (questionIndex, answer) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: answer }));
  };

  const nextQuestion = () => {
    if (currentQuiz && currentQuestion < currentQuiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) setCurrentQuestion(prev => prev - 1);
  };

  const completeQuiz = (resultData) => {
    setQuizCompleted(true);
    setResults(resultData);
  };

  const resetQuiz = () => {
    setCurrentQuiz(null);
    setCurrentQuestion(0);
    setAnswers({});
    setQuizStarted(false);
    setQuizCompleted(false);
    setTimeLeft(null);
    setResults(null);
  };

  return (
    <QuizContext.Provider value={{
      currentQuiz, currentQuestion, answers, quizStarted,
      quizCompleted, timeLeft, results,
      startQuiz, answerQuestion, nextQuestion, prevQuestion, completeQuiz, resetQuiz,
      setTimeLeft, setCurrentQuiz
    }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) throw new Error('useQuiz must be used within QuizProvider');
  return context;
};

export default QuizContext;
