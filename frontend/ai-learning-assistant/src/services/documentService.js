import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

const getDocuments = async (searchQuery = '') => {
  try {
    const params = searchQuery ? { search: searchQuery } : {};
    console.log('📡 Fetching documents with params:', params);
    const response = await axiosInstance.get(API_PATHS.DOCUMENTS.GET_DOCUMENTS, { params });
    console.log('✅ Documents fetched:', response.data);
    return response;
  } catch (error) {
    console.error('❌ Failed to fetch documents:', error);
    throw error.response?.data || { message: "Failed to fetch documents" };
  }
};

const uploadDocument = async (formData) => {
  try {
    console.log('📤 UPLOAD REQUEST START');
    console.log('📤 Endpoint:', API_PATHS.DOCUMENTS.UPLOAD);
    console.log('📤 FormData keys:', Array.from(formData.keys()));
    
    const response = await axiosInstance.post(
      API_PATHS.DOCUMENTS.UPLOAD,
      formData
    );
    
    console.log('✅ UPLOAD RESPONSE:', response);
    console.log('✅ Response data:', response.data);
    console.log('✅ Document:', response.data?.data);
    
    return response;
  } catch (error) {
    console.error('❌ UPLOAD ERROR:', error);
    console.error('❌ Error response:', error.response);
    console.error('❌ Error data:', error.response?.data);
    throw error.response?.data || { message: "Failed to upload document" };
  }
};

const deleteDocument = async (id) => {
  try {
    const response = await axiosInstance.delete(
      API_PATHS.DOCUMENTS.DELETE_DOCUMENT(id),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "failed to delete document" };
  }
};

const getDocumentById = async (id) => {
  try {
    const response = await axiosInstance.get(
      API_PATHS.DOCUMENTS.GET_DOCUMENT_BY_ID(id),
    );
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || { message: "Failed to fetch document details" }
    );
  }
};

const documentService = {
  getDocuments,
  uploadDocument,
  deleteDocument,
  getDocumentById,
};

export default documentService;
