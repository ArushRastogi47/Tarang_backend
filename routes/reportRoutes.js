import express from 'express';
import {
  getAllReports,
  getUserReports,
  getReportById
} from '../controllers/reportController.js';

const router = express.Router();

/**
 * @route   GET /api/reports
 * @desc    Get all reports (for officer dashboard)
 * @access  Public
 * @query   page, limit, status, problemType
 */
router.get('/', getAllReports);

/**
 * @route   GET /api/reports/:userId
 * @desc    Get reports by user ID
 * @access  Public
 * @query   page, limit
 */
router.get('/:userId', getUserReports);

/**
 * @route   GET /api/reports/single/:reportId
 * @desc    Get single report by ID
 * @access  Public
 */
router.get('/single/:reportId', getReportById);

export default router;

