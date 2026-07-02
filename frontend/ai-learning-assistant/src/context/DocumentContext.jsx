import React, { createContext, useContext, useState, useCallback } from 'react';
import documentService from '../services/documentService';

const DocumentContext = createContext(null);

export const DocumentProvider = ({ children }) => {
  const [documents, setDocuments] = useState([]);
  const [currentDocument, setCurrentDocument] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchDocuments = useCallback(async (searchQuery = '') => {
    setLoading(true);
    try {
      const response = await documentService.getDocuments(searchQuery);
      const docs = response?.data?.data || response?.data || [];
      setDocuments(Array.isArray(docs) ? docs : []);
    } catch (error) {
      console.error('Failed to fetch documents:', error);
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadDocument = useCallback(async (file, onProgress) => {
    if (!file) {
      console.error('❌ No file provided');
      throw new Error('No file selected');
    }
    
    setUploading(true);
    setUploadProgress(0);
    
    try {
      console.log('📤 UPLOAD START');
      console.log('📄 File:', file.name);
      console.log('📄 Type:', file.type);
      console.log('📄 Size:', file.size, 'bytes');
      
      // Validate file
      if (!file.type || (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf'))) {
        throw new Error('Only PDF files are supported');
      }
      
      if (file.size > 20 * 1024 * 1024) {
        throw new Error('File size must be under 20MB');
      }
      
      const formData = new FormData();
      formData.append('file', file);
      
      console.log('📦 FormData created');
      console.log('📦 FormData has file:', formData.has('file'));
      
      setUploadProgress(30);
      
      const response = await documentService.uploadDocument(formData);
      
      console.log('✅ UPLOAD COMPLETE');
      console.log('✅ Full response:', response);
      
      setUploadProgress(70);
      
      // Backend returns: { success: true, data: document }
      const newDoc = response?.data?.data || response?.data;
      
      console.log('✅ Extracted document:', newDoc);
      
      if (!newDoc || !newDoc._id) {
        console.error('❌ Invalid document data:', newDoc);
        throw new Error('Upload failed - invalid document data received');
      }
      
      setDocuments(prev => [newDoc, ...prev]);
      setUploadProgress(100);
      
      console.log('✅ Document added to list');
      
      return newDoc;
    } catch (error) {
      console.error('❌ UPLOAD FAILED:', error);
      setUploadProgress(0);
      throw error;
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 1500);
    }
  }, []);

  const deleteDocument = useCallback(async (id) => {
    await documentService.deleteDocument(id);
    setDocuments(prev => prev.filter(d => d._id !== id));
    if (currentDocument?._id === id) setCurrentDocument(null);
  }, [currentDocument]);

  const selectDocument = useCallback(async (doc) => {
    setCurrentDocument(doc);
  }, []);

  return (
    <DocumentContext.Provider value={{
      documents, currentDocument, uploading, uploadProgress, loading,
      fetchDocuments, uploadDocument, deleteDocument, selectDocument, setCurrentDocument
    }}>
      {children}
    </DocumentContext.Provider>
  );
};

export const useDocument = () => {
  const context = useContext(DocumentContext);
  if (!context) throw new Error('useDocument must be used within DocumentProvider');
  return context;
};

export default DocumentContext;
