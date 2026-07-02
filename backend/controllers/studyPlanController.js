import StudyPlan from '../models/StudyPlan.js';
import Document from '../models/Document.js';
import Quiz from '../models/Quiz.js';
import Flashcard from '../models/Flashcard.js';
import { generateStudyPlan } from '../utils/studyPlanGenerator.js';

// @desc    Generate study plan based on quiz performance
// @route   POST /api/study-plans/generate
// @access  Private
export const createStudyPlan = async (req, res, next) => {
    try {
        const { documentId, quizId } = req.body;

        if (!documentId) {
            return res.status(400).json({
                success: false,
                error: 'Please provide documentId',
                statusCode: 400
            });
        }

        // Get document
        const document = await Document.findOne({
            _id: documentId,
            userId: req.user._id,
            status: 'ready'
        });

        if (!document) {
            return res.status(404).json({
                success: false,
                error: 'Document not found or not ready',
                statusCode: 404
            });
        }

        // Get quiz if provided
        let quiz = null;
        let quizScore = 0;
        let weakTopics = [];

        if (quizId) {
            quiz = await Quiz.findOne({
                _id: quizId,
                userId: req.user._id,
                documentId: documentId
            });

            if (quiz && quiz.completedAt) {
                quizScore = quiz.score;
                
                // Extract weak topics from incorrect answers
                quiz.questions.forEach((question, index) => {
                    const userAnswer = quiz.userAnswers.find(ua => ua.questionIndex === index);
                    if (userAnswer && !userAnswer.isCorrect) {
                        // Extract topic from question (simplified)
                        weakTopics.push(question.question.split(' ').slice(0, 5).join(' '));
                    }
                });
            }
        }

        // Get flashcards
        const flashcards = await Flashcard.findOne({
            userId: req.user._id,
            documentId: documentId
        });

        const flashcardTopics = flashcards 
            ? flashcards.cards.map(card => card.question.split('?')[0]).slice(0, 5)
            : [];

        // Extract topics from document (simplified - first few sentences)
        const topics = document.extractedText
            .split('.')
            .slice(0, 10)
            .map(s => s.trim())
            .filter(s => s.length > 10 && s.length < 100);

        // Generate summary (use first 500 chars as summary)
        const summary = document.extractedText.substring(0, 500) + '...';

        // Generate study plan using Gemini
        const planData = await generateStudyPlan({
            summary,
            topics,
            flashcardTopics,
            quizScore,
            weakTopics: weakTopics.length > 0 ? weakTopics : ['General concepts']
        });

        // Save study plan to database
        const studyPlan = await StudyPlan.create({
            userId: req.user._id,
            documentId: document._id,
            quizId: quizId || null,
            plan: planData.study_plan,
            improvementTip: planData.improvement_tip,
            quizScore,
            weakTopics
        });

        res.status(201).json({
            success: true,
            data: studyPlan,
            message: 'Study plan generated successfully'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all study plans for user
// @route   GET /api/study-plans
// @access  Private
export const getStudyPlans = async (req, res, next) => {
    try {
        const studyPlans = await StudyPlan.find({
            userId: req.user._id
        })
        .populate('documentId', 'title fileName')
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: studyPlans.length,
            data: studyPlans
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single study plan
// @route   GET /api/study-plans/:id
// @access  Private
export const getStudyPlan = async (req, res, next) => {
    try {
        const studyPlan = await StudyPlan.findOne({
            _id: req.params.id,
            userId: req.user._id
        }).populate('documentId', 'title fileName');

        if (!studyPlan) {
            return res.status(404).json({
                success: false,
                error: 'Study plan not found',
                statusCode: 404
            });
        }

        res.status(200).json({
            success: true,
            data: studyPlan
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update study plan day completion
// @route   PUT /api/study-plans/:id/complete-day
// @access  Private
export const completePlanDay = async (req, res, next) => {
    try {
        const { dayIndex } = req.body;

        const studyPlan = await StudyPlan.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!studyPlan) {
            return res.status(404).json({
                success: false,
                error: 'Study plan not found',
                statusCode: 404
            });
        }

        if (dayIndex < 0 || dayIndex >= studyPlan.plan.length) {
            return res.status(400).json({
                success: false,
                error: 'Invalid day index',
                statusCode: 400
            });
        }

        studyPlan.plan[dayIndex].completed = true;

        // Check if all days are completed
        const allCompleted = studyPlan.plan.every(day => day.completed);
        if (allCompleted) {
            studyPlan.status = 'completed';
        }

        await studyPlan.save();

        res.status(200).json({
            success: true,
            data: studyPlan,
            message: 'Day marked as completed'
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete study plan
// @route   DELETE /api/study-plans/:id
// @access  Private
export const deleteStudyPlan = async (req, res, next) => {
    try {
        const studyPlan = await StudyPlan.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!studyPlan) {
            return res.status(404).json({
                success: false,
                error: 'Study plan not found',
                statusCode: 404
            });
        }

        await studyPlan.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Study plan deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
