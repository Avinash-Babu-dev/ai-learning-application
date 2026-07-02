import express from 'express';
import {
    createStudyPlan,
    getStudyPlans,
    getStudyPlan,
    completePlanDay,
    deleteStudyPlan
} from '../controllers/studyPlanController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.post('/generate', createStudyPlan);
router.get('/', getStudyPlans);
router.get('/:id', getStudyPlan);
router.put('/:id/complete-day', completePlanDay);
router.delete('/:id', deleteStudyPlan);

export default router;
