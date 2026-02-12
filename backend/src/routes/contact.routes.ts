import { Router } from 'express';
import { ContactController } from '../controllers/contact.controller';
import { validate } from '../middleware/validate.middleware';
import { authenticate } from '../middleware/auth.middleware';
import {
  createContactSchema,
  updateContactSchema,
} from '../validators/contact.validator';

const router = Router();
const contactController = new ContactController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/contacts
 * @desc    Create a new contact
 * @access  Private
 */
router.post(
  '/',
  validate(createContactSchema),
  contactController.createContact.bind(contactController)
);

/**
 * @route   GET /api/v1/contacts
 * @desc    Get all contacts with pagination and filters
 * @access  Private
 */
router.get('/', contactController.getContacts.bind(contactController));

/**
 * @route   GET /api/v1/contacts/stats
 * @desc    Get contact statistics
 * @access  Private
 */
router.get('/stats', contactController.getContactStats.bind(contactController));

/**
 * @route   GET /api/v1/contacts/:id
 * @desc    Get a single contact by ID
 * @access  Private
 */
router.get('/:id', contactController.getContactById.bind(contactController));

/**
 * @route   PUT /api/v1/contacts/:id
 * @desc    Update a contact
 * @access  Private
 */
router.put(
  '/:id',
  validate(updateContactSchema),
  contactController.updateContact.bind(contactController)
);

/**
 * @route   DELETE /api/v1/contacts/:id
 * @desc    Delete a contact
 * @access  Private
 */
router.delete('/:id', contactController.deleteContact.bind(contactController));

export default router;
