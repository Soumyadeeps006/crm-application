import { Router } from 'express';
import { EmailTemplateController } from '../controllers/email-template.controller';
import { validate } from '../middleware/validate.middleware';
import { authenticate } from '../middleware/auth.middleware';
import {
  createEmailTemplateSchema,
  updateEmailTemplateSchema,
  sendEmailSchema,
} from '../validators/email-template.validator';

const router = Router();
const emailTemplateController = new EmailTemplateController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/email-templates
 * @desc    Create email template
 * @access  Private
 */
router.post(
  '/',
  validate(createEmailTemplateSchema),
  emailTemplateController.createTemplate.bind(emailTemplateController)
);

/**
 * @route   GET /api/v1/email-templates
 * @desc    Get all templates
 * @access  Private
 */
router.get(
  '/',
  emailTemplateController.getTemplates.bind(emailTemplateController)
);

/**
 * @route   GET /api/v1/email-templates/categories
 * @desc    Get template categories
 * @access  Private
 */
router.get(
  '/categories',
  emailTemplateController.getCategories.bind(emailTemplateController)
);

/**
 * @route   GET /api/v1/email-templates/:id
 * @desc    Get template by ID
 * @access  Private
 */
router.get(
  '/:id',
  emailTemplateController.getTemplateById.bind(emailTemplateController)
);

/**
 * @route   PUT /api/v1/email-templates/:id
 * @desc    Update template
 * @access  Private
 */
router.put(
  '/:id',
  validate(updateEmailTemplateSchema),
  emailTemplateController.updateTemplate.bind(emailTemplateController)
);

/**
 * @route   DELETE /api/v1/email-templates/:id
 * @desc    Delete template
 * @access  Private
 */
router.delete(
  '/:id',
  emailTemplateController.deleteTemplate.bind(emailTemplateController)
);

/**
 * @route   POST /api/v1/email-templates/:id/render
 * @desc    Render template with variables
 * @access  Private
 */
router.post(
  '/:id/render',
  emailTemplateController.renderTemplate.bind(emailTemplateController)
);

/**
 * @route   POST /api/v1/email-templates/send
 * @desc    Send email using template
 * @access  Private
 */
router.post(
  '/send',
  validate(sendEmailSchema),
  emailTemplateController.sendEmail.bind(emailTemplateController)
);

export default router;
