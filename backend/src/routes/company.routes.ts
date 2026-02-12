import { Router } from 'express';
import { CompanyController } from '../controllers/company.controller';
import { validate } from '../middleware/validate.middleware';
import { authenticate } from '../middleware/auth.middleware';
import {
  createCompanySchema,
  updateCompanySchema,
} from '../validators/company.validator';

const router = Router();
const companyController = new CompanyController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/companies
 * @desc    Create a new company
 * @access  Private
 */
router.post(
  '/',
  validate(createCompanySchema),
  companyController.createCompany.bind(companyController)
);

/**
 * @route   GET /api/v1/companies
 * @desc    Get all companies with pagination and filters
 * @access  Private
 */
router.get('/', companyController.getCompanies.bind(companyController));

/**
 * @route   GET /api/v1/companies/stats
 * @desc    Get company statistics
 * @access  Private
 */
router.get('/stats', companyController.getCompanyStats.bind(companyController));

/**
 * @route   GET /api/v1/companies/:id
 * @desc    Get a single company by ID
 * @access  Private
 */
router.get('/:id', companyController.getCompanyById.bind(companyController));

/**
 * @route   PUT /api/v1/companies/:id
 * @desc    Update a company
 * @access  Private
 */
router.put(
  '/:id',
  validate(updateCompanySchema),
  companyController.updateCompany.bind(companyController)
);

/**
 * @route   DELETE /api/v1/companies/:id
 * @desc    Delete a company
 * @access  Private
 */
router.delete('/:id', companyController.deleteCompany.bind(companyController));

export default router;
