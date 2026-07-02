import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

const generateFlashcards = async(documentId,options) => {
    try{
        console.log('🎴 Generating flashcards for document:', documentId, 'Options:', options);
        const response = await axiosInstance.post(API_PATHS.AI.GENERATE_FLASHCARDS,{documentId,...options});
        console.log('✅ Flashcards generated:', response.data);
        return response.data;
    } catch(error){
        console.error('❌ Failed to generate flashcards:', error);
        
        // Enhanced error message for quota/rate limit errors
        if (error.response?.status === 429 || 
            error.response?.data?.error?.includes('quota') ||
            error.response?.data?.error?.includes('rate limit')) {
            throw { 
                message: 'API quota exceeded. Gemini API free tier limit reached (20 requests/day). Please try again later or upgrade your API plan.',
                status: 429
            };
        }
        
        throw error.response?.data || { message : "Failed to generate flashcards"};
    }
};

const generateQuiz = async(documentId,options)=> {
    try{
        console.log('📝 Generating quiz for document:', documentId, 'Options:', options);
        const response = await axiosInstance.post(API_PATHS.AI.GENERATE_QUIZ,{documentId,...options});
        console.log('✅ Quiz generated:', response.data);
        return response.data;
    }catch(error){
        console.error('❌ Failed to generate quiz:', error);
        
        // Enhanced error message for quota/rate limit errors
        if (error.response?.status === 429 || 
            error.response?.data?.error?.includes('quota') ||
            error.response?.data?.error?.includes('rate limit')) {
            throw { 
                message: 'API quota exceeded. Gemini API free tier limit reached (20 requests/day). Please try again later or upgrade your API plan.',
                status: 429
            };
        }
        
        throw error.response?.data || {message: "Failed to generate quiz"};
    }
}

const generateSummary = async(documentId) => {
    try{
        const response = await axiosInstance.post(API_PATHS.AI.GENERATE_SUMMARY, {documentId});
        return response.data?.data;
    } catch(error){
        // Enhanced error message for quota/rate limit errors
        if (error.response?.status === 429 || 
            error.response?.data?.error?.includes('quota') ||
            error.response?.data?.error?.includes('rate limit')) {
            throw { 
                message: 'API quota exceeded. Gemini API free tier limit reached (20 requests/day). Please try again later or upgrade your API plan.',
                status: 429
            };
        }
        
        throw error.response?.data || {message: 'Failed to generate summary'};
    }
};

const explainConcept = async(documentId,concept)=> {
    try{
        const response = await axiosInstance.post(API_PATHS.AI.EXPLAIN_CONCEPT,{documentId,concept});
        return response.data?.data;
    } catch(error){
        throw error.response?.data || {message: 'Failed to explain concept'};
    }
};

const chat = async(documentId,message) => {
    try{
    console.log('💬 Sending chat message for document:', documentId, 'Message:', message);
    const response = await axiosInstance.post(API_PATHS.AI.CHAT,{documentId, question: message});
    console.log('✅ Chat response:', response.data);
    return response.data?.data;
    }catch(error){
        console.error('❌ Chat request failed:', error);
        
        // Enhanced error message for quota/rate limit errors
        if (error.response?.status === 429 || 
            error.response?.data?.error?.includes('quota') ||
            error.response?.data?.error?.includes('rate limit')) {
            throw { 
                message: 'API quota exceeded. Gemini API free tier limit reached (20 requests/day). Please try again later or upgrade your API plan.',
                error: 'Rate limit exceeded',
                status: 429
            };
        }
        
        throw error.response?.data || {message: 'Chat request failed'};
    }
};

const getChatHistory = async(documentId) => {
    try{
        const response = await axiosInstance.get(API_PATHS.AI.GET_CHAT_HISTORY(documentId));
        return response.data;
    } catch(error){
        throw error.response?.data || {message: 'Failed to fetch chat history'};
    }
};

const aiService = {
    generateFlashcards,
    generateQuiz,
    explainConcept,
    generateSummary,
    chat,
    getChatHistory
}

export default aiService;