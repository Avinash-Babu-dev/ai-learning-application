import mongoose from 'mongoose';

const studyPlanSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    documentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Document',
        required: true
    },
    quizId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Quiz',
        required: false
    },
    plan: [{
        day: {
            type: String,
            required: true
        },
        task: {
            type: String,
            required: true
        },
        completed: {
            type: Boolean,
            default: false
        }
    }],
    improvementTip: {
        type: String,
        default: ''
    },
    quizScore: {
        type: Number,
        required: true
    },
    weakTopics: [{
        type: String
    }],
    status: {
        type: String,
        enum: ['active', 'completed', 'archived'],
        default: 'active'
    }
}, {
    timestamps: true
});

// Index for faster queries
studyPlanSchema.index({ userId: 1, documentId: 1 });
studyPlanSchema.index({ userId: 1, status: 1 });

const StudyPlan = mongoose.model('StudyPlan', studyPlanSchema);
export default StudyPlan;
