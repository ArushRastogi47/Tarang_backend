import Report from '../models/Report.js';

/**
 * Get statistics about disaster reports
 * GET /api/statistics
 */
export const getStatistics = async (req, res) => {
  try {
    // Total reports
    const totalReports = await Report.countDocuments();

    // Active disasters (pending + in-progress)
    const activeDisasters = await Report.countDocuments({
      status: { $in: ['pending', 'in-progress'] }
    });

    // Most common problem type
    const problemTypeStats = await Report.aggregate([
      {
        $group: {
          _id: '$problemType',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 1
      }
    ]);

    const mostCommonProblemType = problemTypeStats.length > 0
      ? { type: problemTypeStats[0]._id, count: problemTypeStats[0].count }
      : { type: 'N/A', count: 0 };

    // Reports by status
    const statusStats = await Report.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const statusBreakdown = {
      pending: 0,
      'in-progress': 0,
      resolved: 0
    };

    statusStats.forEach(stat => {
      statusBreakdown[stat._id] = stat.count;
    });

    // Reports by problem type
    const problemTypeBreakdown = await Report.aggregate([
      {
        $group: {
          _id: '$problemType',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Recent reports (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentReports = await Report.countDocuments({
      createdAt: { $gte: sevenDaysAgo }
    });

    res.json({
      success: true,
      data: {
        totalReports,
        activeDisasters,
        recentReports,
        mostCommonProblemType,
        statusBreakdown,
        problemTypeBreakdown: problemTypeBreakdown.map(item => ({
          type: item._id,
          count: item.count
        }))
      }
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics.',
      error: error.message
    });
  }
};

