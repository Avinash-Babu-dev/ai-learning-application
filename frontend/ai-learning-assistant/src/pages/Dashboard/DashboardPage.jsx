import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, Brain, FileText, Flame, Target,
  ChevronRight, Sparkles, Award
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useDocument } from '../../context/DocumentContext';
import progressService from '../../services/progressService';
import ProgressBar from '../../components/common/ProgressBar';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import AnimatedCounter from '../../components/common/AnimatedCounter';
import moment from 'moment';

const StatCard = ({ icon: Icon, label, value, sub, color, gradient, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -4, boxShadow: '0 12px 24px -10px rgba(124, 58, 237, 0.3)' }}
    className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 relative overflow-hidden transition-all"
  >
    <div className={`absolute top-0 right-0 w-24 h-24 rounded-full ${gradient} opacity-10 translate-x-8 -translate-y-8`} />
    <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-4 shadow-lg`}>
      <Icon size={18} className="text-white" />
    </div>
    <p className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
      {typeof value === 'number' ? <AnimatedCounter value={value} /> : value}
    </p>
    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{label}</p>
    {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
  </motion.div>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const { documents, fetchDocuments, loading: docsLoading } = useDocument();
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadDashboardStats = async () => {
      try {
        setLoading(true);
        await fetchDocuments();
        const response = await progressService.getDashboardData();
        console.log('📊 Dashboard data received:', response);
        
        // Backend returns: { success: true, data: { overview: {...}, recentActivity: {...} } }
        setDashData(response?.data || response);
      } catch (error) {
        console.error('❌ Failed to load dashboard:', error);
        setDashData(null);
      } finally {
        setLoading(false);
      }
    };
    
    loadDashboardStats();
  }, []);

  // Extract values from nested structure with fallbacks
  const overview = dashData?.overview || {};
  const totalQuizzes = overview?.totalQuizzes || overview?.completedQuizzes || 0;
  const avgScore = overview?.averageScore || overview?.avgScore || 0;
  const totalFlashcards = overview?.totalFlashcards || overview?.reviewedFlashcards || 0;
  const streak = overview?.studyStreak || overview?.streak || 0;
  const documentsCount = overview?.totalDocuments || documents.length || 0;

  const stats = [
    { icon: FileText, label: 'Documents', value: documentsCount, sub: 'Uploaded PDFs', color: 'bg-violet-500', gradient: 'bg-violet-500', delay: 0.1 },
    { icon: Brain, label: 'Quizzes Taken', value: totalQuizzes, sub: 'Total attempts', color: 'bg-indigo-500', gradient: 'bg-indigo-500', delay: 0.15 },
    { icon: BookOpen, label: 'Flashcards', value: totalFlashcards, sub: 'Cards reviewed', color: 'bg-pink-500', gradient: 'bg-pink-500', delay: 0.2 },
    { icon: Target, label: 'Avg Score', value: avgScore ? `${Math.round(avgScore)}%` : '0%', sub: 'Quiz performance', color: 'bg-emerald-500', gradient: 'bg-emerald-500', delay: 0.25 },
  ];

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 rounded-3xl p-8 overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full translate-x-24 -translate-y-24" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/5 rounded-full -translate-x-16 translate-y-16" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={16} className="text-violet-200" />
            <span className="text-violet-200 text-sm font-medium">{greeting()}</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {user?.username ? `Hey, ${user.username} 👋` : 'Welcome back!'}
          </h1>
          <p className="text-violet-200/80 text-sm max-w-lg">
            Your AI study assistant is ready. Upload a PDF to start learning with personalized flashcards, quizzes, and chat.
          </p>
          {streak > 0 && (
            <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-white/15 backdrop-blur-sm rounded-xl">
              <Flame size={16} className="text-orange-300" />
              <span className="text-white font-semibold text-sm">{streak} day streak!</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          // Loading skeleton for stats
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700">
              <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse mb-4" />
              <div className="h-8 w-16 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-2" />
              <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
            </div>
          ))
        ) : (
          stats.map(s => (
            <StatCard key={s.label} {...s} />
          ))
        )}
      </div>

      {/* Recent Documents + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent documents */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700">
            <h2 className="font-bold text-slate-800 dark:text-white">Recent Documents</h2>
            <button onClick={() => navigate('/documents')} className="text-xs text-violet-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View all <ChevronRight size={12} />
            </button>
          </div>
          <div className="divide-y divide-slate-50 dark:divide-slate-700">
            {docsLoading ? (
              <div className="p-6"><SkeletonLoader type="card" count={3} /></div>
            ) : documents.length === 0 ? (
              <div className="p-12 text-center">
                <FileText size={32} className="text-slate-300 mx-auto mb-3" />
                <p className="text-slate-400 text-sm">No documents yet. Upload your first PDF!</p>
                <button onClick={() => navigate('/documents')} className="mt-3 px-4 py-2 bg-violet-600 text-white rounded-xl text-xs font-semibold hover:bg-violet-700 transition-colors">
                  Upload PDF
                </button>
              </div>
            ) : (
              documents.slice(0, 5).map((doc, i) => (
                <motion.button
                  key={doc._id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/documents/${doc._id}`)}
                  className="w-full flex items-center gap-4 px-6 py-3.5 hover:bg-violet-50 dark:hover:bg-violet-900/10 transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center flex-shrink-0">
                    <FileText size={16} className="text-violet-600" />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                      {doc?.title || doc?.filename || doc?.originalName || 'Untitled'}
                    </p>
                    <p className="text-xs text-slate-400">{moment(doc.createdAt).fromNow()}</p>
                  </div>
                  <ChevronRight size={14} className="text-slate-300 flex-shrink-0" />
                </motion.button>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5">
            <h2 className="font-bold text-slate-800 dark:text-white mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {[
                { icon: FileText, label: 'Upload PDF', desc: 'Add new document', path: '/documents', color: 'bg-violet-50 text-violet-600 dark:bg-violet-900/30' },
                { icon: BookOpen, label: 'My Flashcards', desc: 'Review cards', path: '/flashcards', color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30' },
                { icon: Brain, label: 'Take a Quiz', desc: 'Test your knowledge', path: '/documents', color: 'bg-pink-50 text-pink-600 dark:bg-pink-900/30' },
              ].map(({ icon: Icon, label, desc, path, color }) => (
                <motion.button
                  key={label}
                  whileHover={{ x: 4 }}
                  onClick={() => navigate(path)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all"
                >
                  <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={16} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</p>
                    <p className="text-xs text-slate-400">{desc}</p>
                  </div>
                  <ChevronRight size={12} className="text-slate-300 ml-auto" />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Performance card */}
          {dashData && (
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800/30 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Award size={16} className="text-emerald-600" />
                <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">Performance</span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                    <span>Quiz Accuracy</span>
                    <span className="font-semibold text-emerald-600">{Math.round(avgScore)}%</span>
                  </div>
                  <ProgressBar value={avgScore} max={100} color="emerald" size="sm" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;