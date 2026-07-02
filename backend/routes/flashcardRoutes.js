import express from 'express';
import {getAllFlashcards, getAllFlashcardSets, reviewFlashcard, toggleStarFlashcard,deleteFlashcardSet} from '../controllers/flashcardController.js';
import protect from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

router.get('/',getAllFlashcardSets);
router.get('/:documentId',getAllFlashcards);
router.post('/:cardId/review',reviewFlashcard);
router.put('/:cardId/star',toggleStarFlashcard);
router.delete('/:id',deleteFlashcardSet);

export default router;