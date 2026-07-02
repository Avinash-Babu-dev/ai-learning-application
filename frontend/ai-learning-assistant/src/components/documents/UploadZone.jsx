import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react';

const UploadZone = ({ onUpload, uploading = false, progress = 0 }) => {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFile(dropped);
  }, []);

  const handleFile = (f) => {
    setError('');
    console.log('📄 File selected:', f.name, 'Type:', f.type, 'Size:', f.size);
    
    // Validate file type - accept application/pdf or .pdf extension
    const isPDF = f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf');
    if (!isPDF) {
      setError('Only PDF files are supported.');
      console.error('❌ Invalid file type:', f.type);
      return;
    }
    
    if (f.size > 20 * 1024 * 1024) {
      setError('File size must be under 20MB.');
      console.error('❌ File too large:', f.size);
      return;
    }
    
    console.log('✅ File validated successfully');
    setFile(f);
  };

  const handleUpload = () => {
    if (file && onUpload) {
      console.log('📤 Starting upload for:', file.name);
      onUpload(file)
        .then(() => {
          console.log('✅ Upload successful');
          setFile(null);
        })
        .catch((err) => {
          console.error('❌ Upload failed:', err);
          setError(err?.message || 'Upload failed. Please try again.');
        });
    }
  };

  const formatSize = (bytes) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-4">
      <motion.div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        animate={{ scale: dragOver ? 1.01 : 1 }}
        className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-200 cursor-pointer group
          ${dragOver ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20' : 'border-slate-200 dark:border-slate-700 hover:border-violet-400 hover:bg-violet-50/50 dark:hover:bg-violet-900/10'}`}
        onClick={() => document.getElementById('pdf-upload-input').click()}
      >
        <input
          id="pdf-upload-input"
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={e => e.target.files[0] && handleFile(e.target.files[0])}
        />

        <motion.div
          animate={{ y: dragOver ? -4 : 0 }}
          className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/50 dark:to-indigo-900/50 flex items-center justify-center group-hover:scale-105 transition-transform"
        >
          <Upload size={28} className="text-violet-500" />
        </motion.div>

        <p className="text-base font-bold text-slate-700 dark:text-slate-200 mb-1">
          {dragOver ? 'Drop your PDF here' : 'Upload a PDF document'}
        </p>
        <p className="text-sm text-slate-400">Drag & drop or click to browse · Max 20MB</p>

        <AnimatePresence>
          {dragOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 rounded-2xl bg-violet-500/5 border-2 border-violet-500 pointer-events-none"
            />
          )}
        </AnimatePresence>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-600 dark:text-red-400 text-sm"
        >
          <AlertCircle size={16} /> {error}
        </motion.div>
      )}

      <AnimatePresence>
        {file && !uploading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-3 p-4 bg-violet-50 dark:bg-violet-900/20 rounded-2xl"
          >
            <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center flex-shrink-0">
              <FileText size={18} className="text-violet-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{file.name}</p>
              <p className="text-xs text-slate-400">{formatSize(file.size)}</p>
            </div>
            <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="text-slate-400 hover:text-red-500 transition-colors">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Progress */}
      <AnimatePresence>
        {uploading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2"
          >
            <div className="flex justify-between text-xs text-slate-500">
              <span>Uploading &amp; processing...</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {file && !uploading && (
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleUpload}
          className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-xl transition-all flex items-center justify-center gap-2"
        >
          <Upload size={16} /> Upload & Analyze
        </motion.button>
      )}
    </div>
  );
};

export default UploadZone;
