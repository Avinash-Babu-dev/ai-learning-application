import React, { lazy, Suspense } from "react";
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Contexts
import { AuthProvider, useAuth } from "./context/AuthContext";
import { DocumentProvider } from "./context/DocumentContext";
import { QuizProvider } from "./context/QuizContext";

// Pages - Auth (not lazy loaded for faster initial access)
import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";

// Lazy load protected pages for better performance
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
const DashboardPage = lazy(() => import("./pages/Dashboard/DashboardPage"));
const DocumentListPage = lazy(() => import("./pages/Documents/DocumentListPage"));
const DocumentDetailPage = lazy(() => import("./pages/Documents/DocumentDetailPage"));
const FlashcardsListPage = lazy(() => import("./pages/Flashcards/FlashcardsListPage"));
const FlashcardPage = lazy(() => import("./pages/Flashcards/FlashcardPage"));
const ProfilePage = lazy(() => import("./pages/Profile/ProfilePage"));
const QuizResultPage = lazy(() => import("./pages/Quizzes/QuizResultPage"));
const QuizTakePage = lazy(() => import("./pages/Quizzes/QuizTakePage"));
const QuizHistoryPage = lazy(() => import("./pages/Quizzes/QuizHistoryPage"));
const Quiz = lazy(() => import("./components/quizzes/Quiz"));
const StudyPlansPage = lazy(() => import("./pages/StudyPlan/StudyPlansPage"));

// Components
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Loading component
const PageLoader = () => (
  <div className="flex items-center justify-center h-screen bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800">
    <div className="text-center">
      <div className="w-14 h-14 border-4 border-violet-200 dark:border-violet-700 border-t-violet-600 dark:border-t-violet-400 rounded-full animate-spin mx-auto mb-4" />
      <p className="text-slate-600 dark:text-slate-300 font-semibold">Loading...</p>
    </div>
  </div>
);

const AppRoutes = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <PageLoader />;
  }

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* No route for / - landing page handles that */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/signup" element={<RegisterPage />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/documents" element={<DocumentListPage />} />
          <Route path="/documents/:id" element={<DocumentDetailPage />} />
          <Route path="/flashcards" element={<FlashcardsListPage />} />
          <Route path="/documents/:id/flashcards" element={<FlashcardPage />} />
          <Route path="/quiz/:documentId" element={<Quiz />} />
          <Route path="/quizzes/recent" element={<QuizHistoryPage />} />
          <Route path="/quizzes/:quizId" element={<QuizTakePage />} />
          <Route path="/quizzes/:quizId/results" element={<QuizResultPage />} />
          <Route path="/study-plans" element={<StudyPlansPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <DocumentProvider>
        <QuizProvider>
          <Router>
            <AppRoutes />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                className: '',
                style: {},
                success: {
                  iconTheme: { primary: '#8b5cf6', secondary: '#fff' },
                  className: 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700',
                },
                error: {
                  iconTheme: { primary: '#f43f5e', secondary: '#fff' },
                  className: 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700',
                },
              }}
            />
          </Router>
        </QuizProvider>
      </DocumentProvider>
    </AuthProvider>
  );
};

export default App;