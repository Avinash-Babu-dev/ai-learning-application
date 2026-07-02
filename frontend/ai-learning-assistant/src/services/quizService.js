import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

const getQuizzesforDocument = async(documentId) => {
    try{
        const response = await axiosInstance.get(API_PATHS.QUIZZES.GET_QUIZZES_FOR_DOC(documentId));
        return response.data;
    }catch(error){
        throw error.response?.data || {message: "Failed to fetch quizzes"};
    }
};

const getQuizById = async(quizId) => {
    try{
    console.log('📚 FETCH QUIZ START');
    console.log('📚 Quiz ID:', quizId);
    console.log('📚 Quiz ID type:', typeof quizId);
    
    // Validate quizId is a string
    if (typeof quizId === 'object') {
      console.error('❌ ERROR: quizId is an object, not a string!', quizId);
      throw new Error('Invalid quiz ID: received object instead of string');
    }
    
    if (!quizId || quizId === 'undefined' || quizId === 'null') {
      console.error('❌ ERROR: Invalid quiz ID:', quizId);
      throw new Error('Invalid quiz ID');
    }
    
    const url = API_PATHS.QUIZZES.GET_QUIZ_BY_ID(quizId);
    console.log('📚 API URL:', url);
    
    const response = await axiosInstance.get(url);
    
    console.log('✅ QUIZ RESPONSE:', response);
    console.log('✅ Response data:', response.data);
    console.log('✅ Quiz data:', response.data?.data);
    
    // Backend returns: { success: true, data: quiz }
    // Quiz object has: { _id, title, questions: [...], totalQuestions, ... }
    return response.data;
    }catch(error){
        console.error('❌ FETCH QUIZ ERROR:', error);
        console.error('❌ Error response:', error.response);
        console.error('❌ Error details:', error.response?.data);
        throw error.response?.data || {message: error.message || "Failed to fetch quiz"};
    }
};

const submitQuiz = async(quizId,answers) => {
    try{
    console.log('📤 Submitting quiz:', quizId, 'Answers:', answers);
    const response = await axiosInstance.post(API_PATHS.QUIZZES.SUBMIT_QUIZ(quizId),{answers});
    console.log('✅ Quiz submitted:', response.data);
    return response.data;
    }catch(error){
        console.error('❌ Failed to submit quiz:', error);
        throw error.response?.data || {message: "failed to submit quiz"};
    }
}

const getQuizResults = async(quizId) => {
    try{
    const response = await axiosInstance.get(API_PATHS.QUIZZES.GET_QUIZ_RESULTS(quizId));
    return response.data;
    }catch(error){
        throw error.response?.data || {message: "failed to fetch quiz results "};
    }
};

const deleteQuiz = async(quizId) => {
    try{
    const response = await axiosInstance.delete(API_PATHS.QUIZZES.DELETE_QUIZ(quizId));
    return response.data;
    }catch(error){
        throw error.response?.data || {message: "failed to delete quiz"};
    }
};

const quizService = {
    getQuizzesforDocument,
    getQuizById,
    submitQuiz,
    getQuizResults,
    deleteQuiz
};
export default quizService;