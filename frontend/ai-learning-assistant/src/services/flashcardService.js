import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

const getAllFlashcardSets = async () => {
  try {
    const response = await axiosInstance.get(
      API_PATHS.FLASHCARDS.GET_ALL_FLASHCARD_SETS,
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to fetch flashcard sets" };
  }
};

const getFlashcardsForDocument = async (documentId) => {
  try {
    console.log('🎴 Fetching flashcards for document:', documentId);
    console.log('🎴 Document ID type:', typeof documentId);
    
    // Validate documentId is a string
    if (typeof documentId === 'object') {
      console.error('❌ ERROR: documentId is an object, not a string!', documentId);
      throw new Error('Invalid document ID: received object instead of string');
    }
    
    if (!documentId || documentId === 'undefined' || documentId === 'null') {
      console.error('❌ ERROR: Invalid document ID:', documentId);
      throw new Error('Invalid document ID');
    }
    
    const url = API_PATHS.FLASHCARDS.GET_FLASHCARDS_FOR_DOC(documentId);
    console.log('🎴 API URL:', url);
    
    const response = await axiosInstance.get(url);
    console.log('✅ Flashcards fetched:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Failed to fetch flashcards:', error);
    console.error('❌ Error details:', error.response?.data);
    throw error.response?.data || { message: error.message || "Failed to fetch flashcards" };
  }
};

const reviewFlashcard = async (cardId) => {
  try {
    const response = await axiosInstance.post(
      API_PATHS.FLASHCARDS.REVIEW_FLASHCARD(cardId),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "failed to review flashcard" };
  }
};

const toggleStar = async (cardId) => {
  try {
    const response = await axiosInstance.put(
      API_PATHS.FLASHCARDS.TOGGLE_STAR(cardId),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "failed to star flashcard" };
  }
};

const deleteFlashcardSet = async (id) => {
  try {
    const response = await axiosInstance.delete(
      API_PATHS.FLASHCARDS.DELETE_FLASHCARD_SET(id),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "failed to delete flashcards" };
  }
};
const flashcardService = {
  getAllFlashcardSets,
  getFlashcardsForDocument,
  reviewFlashcard,
  toggleStar,
  deleteFlashcardSet,
};

export default flashcardService;
