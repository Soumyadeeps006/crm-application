import { Router } from 'express';
import { ActivityController } from '../controllers/activity.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const activityController = new ActivityController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/v1/activities
 * @desc    Get all activities with pagination and filters
 * @access  Private
 */
router.get('/', activityController.getActivities.bind(activityController));

/**
 * @route   GET /api/v1/activities/stats
 * @desc    Get activity statistics
 * @access  Private
 */
router.get(
  '/stats',
  activityController.getActivityStats.bind(activityController)
);

/**
 * @route   GET /api/v1/activities/recent
 * @desc    Get recent activities
 * @access  Private
 */
router.get(
  '/recent',
  activityController.getRecentActivities.bind(activityController)
);

/**
 * @route   GET /api/v1/activities/:id
 * @desc    Get a single activity by ID
 * @access  Private
 */
router.get('/:id', activityController.getActivityById.bind(activityController));

/**
 * @route   GET /api/v1/activities/timeline/:entityType/:entityId
 * @desc    Get activity timeline for an entity
 * @access  Private
 */
router.get(
  '/timeline/:entityType/:entityId',
  activityController.getEntityTimeline.bind(activityController)
);

export default router;
