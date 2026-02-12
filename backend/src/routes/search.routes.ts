import { Router } from 'express';
import { SearchController } from '../controllers/search.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();
const searchController = new SearchController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/v1/search
 * @desc    Global multi-entity search
 * @access  Private
 */
router.get('/', searchController.globalSearch.bind(searchController));

/**
 * @route   POST /api/v1/search/advanced
 * @desc    Advanced search with filters
 * @access  Private
 */
router.post(
  '/advanced',
  searchController.advancedSearch.bind(searchController)
);

/**
 * @route   GET /api/v1/search/suggestions
 * @desc    Get search suggestions/autocomplete
 * @access  Private
 */
router.get(
  '/suggestions',
  searchController.getSearchSuggestions.bind(searchController)
);

export default router;
