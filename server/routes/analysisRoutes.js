import express from 'express';
import { analyzeResume, improveResume, skillGapAnalysis } from '../controllers/analysisController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.post('/analyze', analyzeResume);
router.post('/improve', improveResume);
router.post('/skill-gap', skillGapAnalysis);

export default router;
