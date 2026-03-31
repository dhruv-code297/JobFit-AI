import express from 'express';
import {
  getAllJobs,
  matchJobs,
  getJobById,
} from '../controllers/jobController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

/**
 * GET /api/jobs
 * Get all available jobs
 */
router.get('/', getAllJobs);

/**
 * POST /api/match-jobs
 * Get job matches for given skills
 */
router.post('/match', matchJobs);

/**
 * GET /api/jobs/:id
 * Get single job by ID
 */
router.get('/:id', getJobById);

export default router;
