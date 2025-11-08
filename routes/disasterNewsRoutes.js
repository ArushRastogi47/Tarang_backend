import express from 'express';
import { getDisasterNews } from '../controllers/disasterNewsController.js';

const router = express.Router();

/**
 * @route   GET /api/disaster-news
 * @desc    Get disaster news from web scraping
 * @access  Public
 * @query   region (optional filter)
 */
router.get('/', getDisasterNews);

export default router;

