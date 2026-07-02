import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Plus, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import studyPlanService from '../../services/studyPlanService';
import StudyPlanCard from '../../components/studyplan/StudyPlanCard';
import Loader from '../../components/common/Loader';
import { EmptyState } from '../../components/common/EmptyState';
import toast from 'react-hot-toast';

const StudyPlansPage = () => {
  const [studyPlans, setStudyPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadStudyPlans();
  }, []);

  const loadStudyPlans = async () => {
    try {
      const response = await studyPlanService.getStudyPlans();
      setStudyPlans(response.data || []);
    } catch (error) {
      toast.error('Failed to load study plans');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = (updatedPlan) => {
    setStudyPlans(prev =>
      prev.map(plan => plan._id === updatedPlan._id ? updatedPlan : plan)
    );
  };

  const handleDelete = (planId) => {
    setStudyPlans(prev => prev.filter(plan => plan._id !== planId));
  };

  if (loading) return <Loader text="Loading study plans..." />;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
              <Calendar size={28} className="text-violet-600" />
              My Study Plans
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Personalized learning journeys based on your performance
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/documents')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl font-semibold text-sm shadow-lg shadow-violet-500/30"
          >
            <Plus size={18} />
            Create New Plan
          </motion.button>
        </div>
      </div>

      {/* Study Plans Grid */}
      {studyPlans.length === 0 ? (
        <EmptyState
          icon={<Calendar size={36} className="text-violet-400" />}
          title="No study plans yet"
          description="Complete a quiz to generate a personalized study plan based on your performance."
          action={
            <button
              onClick={() => navigate('/documents')}
              className="px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl font-semibold text-sm shadow-lg"
            >
              <BookOpen size={18} className="inline mr-2" />
              Go to Documents
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {studyPlans.map((plan, index) => (
            <motion.div
              key={plan._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <StudyPlanCard
                studyPlan={plan}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudyPlansPage;
