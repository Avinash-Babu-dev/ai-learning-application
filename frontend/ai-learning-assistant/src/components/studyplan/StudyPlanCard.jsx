import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Circle, Calendar, Target, Trash2, Lightbulb } from 'lucide-react';
import studyPlanService from '../../services/studyPlanService';
import toast from 'react-hot-toast';

const StudyPlanCard = ({ studyPlan, onUpdate, onDelete }) => {
  const [loading, setLoading] = useState(false);

  const handleCompleteDay = async (dayIndex) => {
    if (studyPlan.plan[dayIndex].completed) return;

    setLoading(true);
    try {
      const response = await studyPlanService.completePlanDay(studyPlan._id, dayIndex);
      toast.success(`Day ${dayIndex + 1} completed! 🎉`);
      onUpdate(response.data);
    } catch (error) {
      toast.error(error?.error || 'Failed to mark day as completed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this study plan?')) return;

    try {
      await studyPlanService.deleteStudyPlan(studyPlan._id);
      toast.success('Study plan deleted');
      onDelete(studyPlan._id);
    } catch (error) {
      toast.error(error?.error || 'Failed to delete study plan');
    }
  };

  const completedDays = studyPlan.plan.filter(day => day.completed).length;
  const progress = (completedDays / studyPlan.plan.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Calendar size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg">{studyPlan.documentId?.title || 'Study Plan'}</h3>
              <p className="text-violet-200 text-sm">7-Day Learning Journey</p>
            </div>
          </div>
          <button
            onClick={handleDelete}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span className="font-semibold">{completedDays}/{studyPlan.plan.length} days</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-white rounded-full"
            />
          </div>
        </div>

        {/* Quiz Score */}
        {studyPlan.quizScore > 0 && (
          <div className="mt-4 flex items-center gap-2 text-sm">
            <Target size={16} />
            <span>Based on quiz score: {studyPlan.quizScore}%</span>
          </div>
        )}
      </div>

      {/* Study Plan Days */}
      <div className="p-6 space-y-3">
        {studyPlan.plan.map((day, index) => (
          <motion.button
            key={index}
            onClick={() => handleCompleteDay(index)}
            disabled={day.completed || loading}
            whileHover={{ scale: day.completed ? 1 : 1.02 }}
            whileTap={{ scale: day.completed ? 1 : 0.98 }}
            className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 transition-all text-left
              ${day.completed
                ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800'
                : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 hover:border-violet-300 dark:hover:border-violet-600'
              }`}
          >
            <div className="flex-shrink-0 mt-1">
              {day.completed ? (
                <CheckCircle size={20} className="text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Circle size={20} className="text-slate-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-semibold text-sm mb-1 ${day.completed ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-200'}`}>
                {day.day}
              </p>
              <p className={`text-sm ${day.completed ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'}`}>
                {day.task}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Improvement Tip */}
      {studyPlan.improvementTip && (
        <div className="px-6 pb-6">
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Lightbulb size={20} className="text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm text-amber-900 dark:text-amber-200 mb-1">
                  💡 Improvement Tip
                </p>
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  {studyPlan.improvementTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Status Badge */}
      {studyPlan.status === 'completed' && (
        <div className="px-6 pb-6">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl p-4 text-center">
            <p className="font-bold">🎉 Study Plan Completed!</p>
            <p className="text-sm text-emerald-100 mt-1">Great job on finishing your learning journey!</p>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default StudyPlanCard;
