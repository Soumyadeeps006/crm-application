import { Router } from 'express';
import { NoteController } from '../controllers/note.controller';
import { validate } from '../middleware/validate.middleware';
import { authenticate } from '../middleware/auth.middleware';
import {
  createNoteSchema,
  updateNoteSchema,
} from '../validators/note.validator';

const router = Router();
const noteController = new NoteController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/notes
 * @desc    Create a new note
 * @access  Private
 */
router.post(
  '/',
  validate(createNoteSchema),
  noteController.createNote.bind(noteController)
);

/**
 * @route   GET /api/v1/notes
 * @desc    Get all notes with pagination and filters
 * @access  Private
 */
router.get('/', noteController.getNotes.bind(noteController));

/**
 * @route   GET /api/v1/notes/stats
 * @desc    Get note statistics
 * @access  Private
 */
router.get('/stats', noteController.getNoteStats.bind(noteController));

/**
 * @route   GET /api/v1/notes/:id
 * @desc    Get a single note by ID
 * @access  Private
 */
router.get('/:id', noteController.getNoteById.bind(noteController));

/**
 * @route   PUT /api/v1/notes/:id
 * @desc    Update a note
 * @access  Private (only note owner)
 */
router.put(
  '/:id',
  validate(updateNoteSchema),
  noteController.updateNote.bind(noteController)
);

/**
 * @route   DELETE /api/v1/notes/:id
 * @desc    Delete a note
 * @access  Private (only note owner)
 */
router.delete('/:id', noteController.deleteNote.bind(noteController));

export default router;
