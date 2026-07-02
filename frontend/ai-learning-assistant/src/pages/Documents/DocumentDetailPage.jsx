import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Brain, Sparkles, FileText, Loader2, MessageSquare } from 'lucide-react';
import { useDocument } from '../../context/DocumentContext';
import { ChatProvider } from '../../context/ChatContext';
import ChatArea from '../../components/documents/ChatArea';
import DraggableChatArea from '../../components/documents/DraggableChatArea';
import documentService from '../../services/documentService';
import aiService from '../../services/aiService';
import quizService from '../../services/quizService';
import toast from 'react-hot-toast';

const ActionButton = ({ icon: Icon, label, description, onClick, loading, color = 'violet' }) => {
  const colors = {
    violet: 'from-violet-600 to-indigo-600 shadow-violet-500/25',
    blue: 'from-blue-600 to-cyan-600 shadow-blue-500/25',
    pink: 'from-pink-600 to-rose-600 shadow-pink-500/25',
  };
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={loading}
      className={`flex items-center gap-3 px-4 py-3 bg-gradient-to-r ${colors[color]} text-white font-semibold rounded-xl shadow-lg text-sm disabled:opacity-60 disabled:cursor-not-allowed transition-all`}
    >
      {loading ? <Loader2 size={15} className="animate-spin" /> : <Icon size={15} />}
      <div className="text-left">
        <p className="text-xs font-bold">{label}</p>
        <p className="text-xs opacity-70">{description}</p>
      </div>
    </motion.button>
  );
};

const DocumentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generatingFlashcards, setGeneratingFlashcards] = useState(false);
  const [summary, setSummary] = useState('');
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [chatMode, setChatMode] = useState('embedded'); // 'embedded' or 'draggable'
  const [showDraggableChat, setShowDraggableChat] = useState(false);

  useEffect(() => {
    const loadDoc = async () => {
      try {
        console.log('📄 Loading document:', id);
        const data = await documentService.getDocumentById(id);
        console.log('✅ Document loaded:', data);
        
        const doc = data?.data || data;
        setDocument(doc);
      } catch (error) {
        console.error('❌ Failed to load document:', error);
        toast.error('Failed to load document');
        navigate('/documents');
      } finally {
        setLoading(false);
      }
    };
    loadDoc();
  }, [id]);

  const handleGenerateFlashcards = async () => {
    setGeneratingFlashcards(true);
    try {
      console.log('🎴 Generating flashcards for document:', id);
      const result = await aiService.generateFlashcards(id, { numCards: 10 });
      console.log('✅ Flashcards generated:', result);
      
      toast.success('Flashcards generated!');
      navigate(`/documents/${id}/flashcards`);
    } catch (err) {
      console.error('❌ Failed to generate flashcards:', err);
      toast.error(err?.message || 'Failed to generate flashcards');
    } finally {
      setGeneratingFlashcards(false);
    }
  };

  const handleGenerateQuiz = async () => {
    // Simply navigate to the quiz generation page
    // The Quiz component will handle the API call
    console.log('📝 Navigating to quiz generation page for document:', id);
    navigate(`/quiz/${id}`);
  };

  const handleSummary = async () => {
    if (summary) { setShowSummary(!showSummary); return; }
    setLoadingSummary(true);
    try {
      console.log('📄 Generating summary for document:', id);
      const data = await aiService.generateSummary(id);
      console.log('✅ Summary generated:', data);
      
      const summaryText = data?.summary || data?.content || data || 'Summary generated.';
      setSummary(summaryText);
      setShowSummary(true);
    } catch (err) {
      console.error('❌ Failed to generate summary:', err);
      toast.error(err?.message || 'Failed to generate summary');
    } finally {
      setLoadingSummary(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin mx-auto mb-3" />
          <p className="text-slate-500 text-sm">Loading document...</p>
        </div>
      </div>
    );
  }

  const docTitle = document?.title || document?.filename || document?.originalName || 'Document';

  const toggleChatMode = () => {
    if (chatMode === 'embedded') {
      setChatMode('draggable');
      setShowDraggableChat(true);
    } else {
      setChatMode('embedded');
      setShowDraggableChat(false);
    }
  };

  return (
    <ChatProvider>
      <div className="flex flex-col h-full relative">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-4 relative z-20">
          <button onClick={() => navigate('/documents')} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-all">
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center flex-shrink-0">
              <FileText size={16} className="text-violet-600" />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-slate-800 dark:text-white text-base truncate">{docTitle}</h1>
              <p className="text-xs text-slate-400">AI-powered study workspace</p>
            </div>
          </div>
          {/* Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <ActionButton icon={Sparkles} label="Summary" description="AI overview" onClick={handleSummary} loading={loadingSummary} color="blue" />
            <ActionButton icon={BookOpen} label="Flashcards" description="Generate cards" onClick={handleGenerateFlashcards} loading={generatingFlashcards} color="violet" />
            <ActionButton icon={Brain} label="Quiz" description="Test yourself" onClick={handleGenerateQuiz} loading={false} color="pink" />
            
            {/* Chat Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleChatMode}
              className={`p-3 rounded-xl transition-all ${
                chatMode === 'draggable' 
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
              title={chatMode === 'embedded' ? 'Enable draggable chat' : 'Disable draggable chat'}
            >
              <MessageSquare size={16} />
            </motion.button>
          </div>
        </div>

        {/* Chat Area - Fixed position, not affected by summary */}
        {chatMode === 'embedded' ? (
          <div className="flex-1 p-6 overflow-hidden">
            <div className="h-full">
              <ChatArea documentId={id} documentTitle={docTitle} />
            </div>
          </div>
        ) : (
          <div className="flex-1 p-6 overflow-hidden flex items-center justify-center">
            <div className="text-center max-w-md">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/40 dark:to-indigo-900/40 flex items-center justify-center mx-auto mb-4">
                <MessageSquare size={28} className="text-violet-600" />
              </div>
              <h3 className="font-bold text-slate-700 dark:text-slate-200 mb-2">Draggable Chat Enabled</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                Your chat window is now floating and can be moved anywhere on the screen. 
                Click the chat icon again to return to embedded mode.
              </p>
              <button
                onClick={toggleChatMode}
                className="px-4 py-2 bg-violet-600 text-white rounded-xl text-sm font-semibold hover:bg-violet-700 transition-colors"
              >
                Return to Embedded Chat
              </button>
            </div>
          </div>
        )}

        {/* Summary Panel - Overlay positioned absolutely */}
        <AnimatePresence>
          {showSummary && summary && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="absolute top-20 left-6 right-6 z-30"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl border-2 border-blue-200 dark:border-blue-700 shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Sparkles size={16} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">AI Summary</h3>
                      <p className="text-xs text-blue-100">Generated overview of your document</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowSummary(false)}
                    className="w-9 h-9 rounded-xl hover:bg-white/20 flex items-center justify-center text-white transition-colors group"
                    title="Close summary"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-90 transition-transform">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
                
                {/* Content */}
                <div className="px-6 py-5 max-h-80 overflow-y-auto bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-slate-800 dark:to-slate-900">
                  <div className="prose prose-sm max-w-none">
                    <p className="text-base leading-relaxed text-slate-800 dark:text-slate-100 font-medium whitespace-pre-wrap">
                      {summary}
                    </p>
                  </div>
                </div>
                
                {/* Footer */}
                <div className="px-6 py-3 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span>AI-powered summary</span>
                  </div>
                  <button
                    onClick={() => setShowSummary(false)}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Draggable Chat Window */}
        {showDraggableChat && (
          <DraggableChatArea
            documentId={id}
            documentTitle={docTitle}
            onClose={() => {
              setShowDraggableChat(false);
              setChatMode('embedded');
            }}
          />
        )}
      </div>
    </ChatProvider>
  );
};

export default DocumentDetailPage;