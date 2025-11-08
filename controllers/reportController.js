import Report from '../models/Report.js';
import { uploadToCloudinary } from '../utils/cloudinary.js';

/**
 * Add a new disaster report
 * POST /api/report
 */
export const addReport = async (req, res) => {
  try {
    const { location, coordinates, problemType, description } = req.body;
    const userId = req.userId; // From auth middleware

    // Validate required fields
    if (!location || !coordinates || !problemType || !description) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: location, coordinates, problemType, description'
      });
    }

    // Validate coordinates
    const { lat, lng } = coordinates;
    if (typeof lat !== 'number' || typeof lng !== 'number') {
      return res.status(400).json({
        success: false,
        message: 'Invalid coordinates. lat and lng must be numbers.'
      });
    }

    // Upload image if provided
    let imageUrl = null;
    if (req.file) {
      try {
        const uploadResult = await uploadToCloudinary(req.file.buffer);
        imageUrl = uploadResult.url;
      } catch (error) {
        console.error('Cloudinary upload error:', error);
        return res.status(500).json({
          success: false,
          message: 'Failed to upload image.',
          error: error.message
        });
      }
    }

    // Create report
    const report = new Report({
      userId,
      location,
      coordinates: { lat, lng },
      problemType,
      description,
      imageUrl
    });

    await report.save();

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully.',
      data: report
    });
  } catch (error) {
    console.error('Error adding report:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit report.',
      error: error.message
    });
  }
};

/**
 * Get all reports (for officer dashboard)
 * GET /api/reports
 * Query params: page, limit, status, problemType
 */
export const getAllReports = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    const problemType = req.query.problemType;

    // Build filter
    const filter = {};
    if (status) filter.status = status;
    if (problemType) filter.problemType = problemType;

    // Calculate skip
    const skip = (page - 1) * limit;

    // Get reports with pagination
    const reports = await Report.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    // Get total count
    const total = await Report.countDocuments(filter);

    res.json({
      success: true,
      data: reports,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reports.',
      error: error.message
    });
  }
};

/**
 * Get reports by user ID
 * GET /api/reports/:userId
 */
export const getUserReports = async (req, res) => {
  try {
    const { userId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get user reports
    const reports = await Report.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    // Get total count
    const total = await Report.countDocuments({ userId });

    res.json({
      success: true,
      data: reports,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching user reports:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user reports.',
      error: error.message
    });
  }
};

/**
 * Get single report by ID
 * GET /api/reports/single/:reportId
 */
export const getReportById = async (req, res) => {
  try {
    const { reportId } = req.params;

    const report = await Report.findById(reportId);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found.'
      });
    }

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Error fetching report:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch report.',
      error: error.message
    });
  }
};

