import { Router } from 'express';
import { TaskController } from '../controllers/task.controller';
import { validate } from '../middleware/validate.middleware';
import { authenticate } from '../middleware/auth.middleware';
import {
  createTaskSchema,
  updateTaskSchema,
} from '../validators/task.validator';

const router = Router();
const taskController = new TaskController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/tasks
 * @desc    Create a new task
 * @access  Private
 */
router.post(
  '/',
  validate(createTaskSchema),
  taskController.createTask.bind(taskController)
);

/**
 * @route   GET /api/v1/tasks
 * @desc    Get all tasks with pagination and filters
 * @access  Private
 */
router.get('/', taskController.getTasks.bind(taskController));

/**
 * @route   GET /api/v1/tasks/stats
 * @desc    Get task statistics
 * @access  Private
 */
router.get('/stats', taskController.getTaskStats.bind(taskController));

/**
 * @route   GET /api/v1/tasks/:id
 * @desc    Get a single task by ID
 * @access  Private
 */
router.get('/:id', taskController.getTaskById.bind(taskController));

/**
 * @route   PUT /api/v1/tasks/:id
 * @desc    Update a task
 * @access  Private
 */
router.put(
  '/:id',
  validate(updateTaskSchema),
  taskController.updateTask.bind(taskController)
);

/**
 * @route   DELETE /api/v1/tasks/:id
 * @desc    Delete a task
 * @access  Private
 */
router.delete('/:id', taskController.deleteTask.bind(taskController));

export default router;
