import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const analyticsController = new AnalyticsController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/v1/analytics/dashboard
 * @desc    Get dashboard summary statistics
 * @access  Private
 */
router.get(
  '/dashboard',
  analyticsController.getDashboardStats.bind(analyticsController)
);

/**
 * @route   GET /api/v1/analytics/revenue-trends
 * @desc    Get revenue trends over time
 * @access  Private
 */
router.get(
  '/revenue-trends',
  analyticsController.getRevenueTrends.bind(analyticsController)
);

/**
 * @route   GET /api/v1/analytics/pipeline
 * @desc    Get pipeline analytics by stage
 * @access  Private
 */
router.get(
  '/pipeline',
  analyticsController.getPipelineAnalytics.bind(analyticsController)
);

/**
 * @route   GET /api/v1/analytics/funnel
 * @desc    Get deal conversion funnel
 * @access  Private
 */
router.get(
  '/funnel',
  analyticsController.getDealFunnel.bind(analyticsController)
);

/**
 * @route   GET /api/v1/analytics/performance
 * @desc    Get user performance metrics
 * @access  Private
 */
router.get(
  '/performance',
  analyticsController.getUserPerformance.bind(analyticsController)
);

/**
 * @route   GET /api/v1/analytics/top-contacts
 * @desc    Get top performing contacts
 * @access  Private
 */
router.get(
  '/top-contacts',
  analyticsController.getTopContacts.bind(analyticsController)
);

/**
 * @route   GET /api/v1/analytics/activity-insights
 * @desc    Get activity insights
 * @access  Private
 */
router.get(
  '/activity-insights',
  analyticsController.getActivityInsights.bind(analyticsController)
);

export default router;
