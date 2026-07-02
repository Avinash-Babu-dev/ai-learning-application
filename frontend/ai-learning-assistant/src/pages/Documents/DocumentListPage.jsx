import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Brain, BookOpen, Upload, Search, X } from 'lucide-react';
import { useDocument } from '../../context/DocumentContext';
import DocumentCard from '../../components/documents/DocumentCard';
import UploadZone from '../../components/documents/UploadZone';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import toast from 'react-hot-toast';

const DocumentListPage = () => {
  const { documents, loading, uploading, uploadProgress, fetchDocuments, uploadDocument, deleteDocument } = useDocument();
  const [showUpload, setShowUpload] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // Initial load
  useEffect(() => { 
    fetchDocuments(); 
  }, []);
  
  // Debounced search - only trigger when searchQuery changes
  useEffect(() => {
    if (searchQuery === '') {
      // If search is cleared, fetch all documents immediately
      fetchDocuments('');
      return;
    }
    
    const timer = setTimeout(() => {
      console.log('🔍 Searching for:', searchQuery);
      fetchDocuments(searchQuery);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleUpload = async (file) => {
    try {
      console.log('🚀 Starting document upload...');
      const doc = await uploadDocument(file);
      console.log('✅ Document uploaded:', doc);
      
      toast.success('Document uploaded and ready!');
      setShowUpload(false);
      
      if (doc?._id) {
        navigate(`/documents/${doc._id}`);
      }
    } catch (err) {
      console.error('❌ Upload error:', err);
      toast.error(err?.message || 'Upload failed. Please try again.');
      throw err; // Re-throw to be caught by UploadZone
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDocument(id);
      toast.success('Document deleted');
    } catch {
      toast.error('Failed to delete document');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">My Documents</h1>
          <p className="text-slate-400 text-sm mt-1">{documents.length} {documents.length === 1 ? 'document' : 'documents'} in your library</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-xl transition-all text-sm"
        >
          <Plus size={16} />
          Upload PDF
        </motion.button>
      </div>
      
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search documents, flashcards..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X size={16} className="text-slate-400" />
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <Loader text="Loading your documents..." />
      ) : documents.length === 0 ? (
        <EmptyState
          icon={<FileText size={36} className="text-violet-400" />}
          title={searchQuery ? "No documents found" : "No documents yet"}
          description={searchQuery ? `No documents match "${searchQuery}". Try a different search term.` : "Upload your first PDF to start studying with AI-powered flashcards, quizzes, and chat."}
          action={
            searchQuery ? (
              <button onClick={() => setSearchQuery('')} className="px-6 py-3 bg-slate-600 text-white rounded-xl font-semibold text-sm shadow-lg flex items-center gap-2 hover:bg-slate-700 transition-colors">
                Clear Search
              </button>
            ) : (
              <button onClick={() => setShowUpload(true)} className="px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl font-semibold text-sm shadow-lg shadow-violet-500/25 flex items-center gap-2 hover:opacity-90 transition-opacity">
                <Upload size={16} /> Upload your first PDF
              </button>
            )
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {documents.map((doc, i) => (
            <motion.div
              key={doc._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <DocumentCard
                document={doc}
                onSelect={() => navigate(`/documents/${doc._id}`)}
                onDelete={handleDelete}
              />
            </motion.div>
          ))}
          {/* Upload card */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => setShowUpload(true)}
            className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 text-slate-400 hover:border-violet-400 hover:text-violet-500 hover:bg-violet-50/50 dark:hover:bg-violet-900/10 transition-all h-full min-h-[160px]"
          >
            <div className="w-12 h-12 rounded-xl bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center">
              <Plus size={24} className="text-violet-400" />
            </div>
            <span className="text-sm font-semibold">Upload New PDF</span>
          </motion.button>
        </div>
      )}

      <Modal isOpen={showUpload} onClose={() => setShowUpload(false)} title="Upload Document">
        <UploadZone onUpload={handleUpload} uploading={uploading} progress={uploadProgress} />
      </Modal>
    </div>
  );
};

export default DocumentListPage;