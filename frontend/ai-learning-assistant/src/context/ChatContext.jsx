import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import aiService from '../services/aiService';

const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [currentDocumentId, setCurrentDocumentId] = useState(null);
  const messagesEndRef = useRef(null);

  const loadHistory = useCallback(async (documentId) => {
    if (!documentId) return;
    setCurrentDocumentId(documentId);
    try {
      console.log('📜 Loading chat history for document:', documentId);
      const history = await aiService.getChatHistory(documentId);
      console.log('✅ Chat history loaded:', history);
      
      const chatHistory = history?.data || history || [];
      const formatted = chatHistory.map(item => ({
        id: item._id || Date.now() + Math.random(),
        role: item.role,
        content: item.content || item.message || item.question || item.answer,
        timestamp: item.createdAt || new Date().toISOString(),
      }));
      setMessages(formatted);
      console.log('✅ Formatted messages:', formatted.length);
    } catch (error) {
      console.error('❌ Failed to load chat history:', error);
      setMessages([]);
    }
  }, []);

  const sendMessage = useCallback(async (documentId, message) => {
    if (!message.trim() || sending) return;

    console.log('💬 Sending message:', message);
    
    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMsg]);
    setSending(true);

    try {
      const response = await aiService.chat(documentId, message);
      console.log('✅ Chat response received:', response);
      
      const answer = response?.answer || response?.message || response?.content || response || '';
      const aiMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: typeof answer === 'string' ? answer : JSON.stringify(answer),
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, aiMsg]);
      return aiMsg;
    } catch (error) {
      console.error('❌ Chat error:', error);
      
      // Handle specific error types
      let errorMessage = 'Sorry, an error occurred. Please try again.';
      
      // Check for rate limit / quota errors
      if (error?.error?.includes('quota') || error?.error?.includes('rate limit') || 
          error?.message?.includes('quota') || error?.message?.includes('rate limit') ||
          error?.status === 429) {
        errorMessage = '⚠️ API quota exceeded. The Gemini API free tier has a limit of 20 requests per day. Please try again later or upgrade your API plan.';
      } 
      // Check for API key errors
      else if (error?.error?.includes('API key') || error?.message?.includes('API key')) {
        errorMessage = '⚠️ API key error. Please check your Gemini API configuration.';
      }
      // Use error message from backend if available
      else if (error?.message) {
        errorMessage = error.message;
      } else if (error?.error) {
        errorMessage = error.error;
      }
      
      const errMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: errorMessage,
        isError: true,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setSending(false);
    }
  }, [sending]);

  const clearMessages = useCallback(() => setMessages([]), []);

  return (
    <ChatContext.Provider value={{
      messages, sending, currentDocumentId,
      loadHistory, sendMessage, clearMessages, setCurrentDocumentId, messagesEndRef
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within ChatProvider');
  return context;
};

export default ChatContext;
