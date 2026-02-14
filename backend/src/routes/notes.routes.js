import express from 'express';
import NotesController from '../controllers/notes.controller.js';
import rateLimit from 'express-rate-limit';
import { validateCreateNote, validateGenerateSummary } from '../middlewares/validate.middleware.js';

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many summary requests, please try again later.' }
});

// POST /api/notes - Create a new note
router.post('/', validateCreateNote, NotesController.createNote);

// GET /api/notes/:email - Get notes for a specific lead
router.get('/:email', NotesController.getNotesByEmail);

// POST /api/notes/summary - Generate AI summary
router.post('/summary', aiLimiter, validateGenerateSummary, NotesController.generateSummary);

export default router;
