import { scrapeDisasterNews } from '../utils/scraper.js';

/**
 * Get disaster news from web scraping
 * GET /api/disaster-news
 * Query param: region (optional filter)
 */
export const getDisasterNews = async (req, res) => {
  try {
    const region = req.query.region || null;

    // Scrape news from all sources
    const articles = await scrapeDisasterNews(region);

    res.json({
      success: true,
      count: articles.length,
      data: articles,
      region: region || 'All regions'
    });
  } catch (error) {
    console.error('Error fetching disaster news:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch disaster news.',
      error: error.message
    });
  }
};

