import express from 'express';
import { getStatistics } from '../controllers/statisticsController.js';

const router = express.Router();

/**
 * @route   GET /api/statistics
 * @desc    Get statistics about disaster reports
 * @access  Public
 */
router.get('/', getStatistics);

export default router;

