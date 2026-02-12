import { Router } from 'express';
import { DealController } from '../controllers/deal.controller';
import { validate } from '../middleware/validate.middleware';
import { authenticate } from '../middleware/auth.middleware';
import {
  createDealSchema,
  updateDealSchema,
} from '../validators/deal.validator';

const router = Router();
const dealController = new DealController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/deals
 * @desc    Create a new deal
 * @access  Private
 */
router.post(
  '/',
  validate(createDealSchema),
  dealController.createDeal.bind(dealController)
);

/**
 * @route   GET /api/v1/deals
 * @desc    Get all deals with pagination and filters
 * @access  Private
 */
router.get('/', dealController.getDeals.bind(dealController));

/**
 * @route   GET /api/v1/deals/stats
 * @desc    Get deal statistics
 * @access  Private
 */
router.get('/stats', dealController.getDealStats.bind(dealController));

/**
 * @route   GET /api/v1/deals/pipeline
 * @desc    Get deals organized by pipeline stage
 * @access  Private
 */
router.get('/pipeline', dealController.getDealsByPipeline.bind(dealController));

/**
 * @route   GET /api/v1/deals/:id
 * @desc    Get a single deal by ID
 * @access  Private
 */
router.get('/:id', dealController.getDealById.bind(dealController));

/**
 * @route   PUT /api/v1/deals/:id
 * @desc    Update a deal
 * @access  Private
 */
router.put(
  '/:id',
  validate(updateDealSchema),
  dealController.updateDeal.bind(dealController)
);

/**
 * @route   DELETE /api/v1/deals/:id
 * @desc    Delete a deal
 * @access  Private
 */
router.delete('/:id', dealController.deleteDeal.bind(dealController));

export default router;
