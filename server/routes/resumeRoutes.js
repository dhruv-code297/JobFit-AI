import express from 'express';
import { upload } from '../utils/multer.js';
import { protect } from '../middleware/authMiddleware.js';
import {
  uploadResume,
  getResume,
  getUserResumes,
  deleteResume,
} from '../controllers/resumeController.js';

const router = express.Router();

router.use(protect);

/**
 * POST /api/resume/upload
 * Upload a resume PDF file
 */
router.post('/upload', upload.single('resume'), uploadResume);

/**
 * GET /api/resume/:id
 * Get resume details
 */
router.get('/:id', getResume);

/**
 * GET /api/resume
 * Get user's resume history
 */
router.get('/', getUserResumes);

/**
 * DELETE /api/resume/:id
 * Delete resume
 */
router.delete('/:id', deleteResume);

export default router;
