import axiosInstance from "../utils/axiosInstance.js";

const generateStudyPlan = async (documentId, quizId = null) => {
  try {
    const response = await axiosInstance.post('/api/study-plans/generate', {
      documentId,
      quizId
    });
    return response.data;
  } catch (error) {
    console.error('Generate study plan error:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to generate study plan' };
  }
};

const getStudyPlans = async () => {
  try {
    const response = await axiosInstance.get('/api/study-plans');
    return response.data;
  } catch (error) {
    console.error('Get study plans error:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch study plans' };
  }
};

const getStudyPlan = async (id) => {
  try {
    const response = await axiosInstance.get(`/api/study-plans/${id}`);
    return response.data;
  } catch (error) {
    console.error('Get study plan error:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch study plan' };
  }
};

const completePlanDay = async (id, dayIndex) => {
  try {
    const response = await axiosInstance.put(`/api/study-plans/${id}/complete-day`, {
      dayIndex
    });
    return response.data;
  } catch (error) {
    console.error('Complete day error:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to mark day as completed' };
  }
};

const deleteStudyPlan = async (id) => {
  try {
    const response = await axiosInstance.delete(`/api/study-plans/${id}`);
    return response.data;
  } catch (error) {
    console.error('Delete study plan error:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to delete study plan' };
  }
};

const studyPlanService = {
  generateStudyPlan,
  getStudyPlans,
  getStudyPlan,
  completePlanDay,
  deleteStudyPlan
};

export default studyPlanService;
