import axios from 'axios';
import * as cheerio from 'cheerio';

/**
 * Scrape disaster news from NDTV
 * @returns {Promise<Array>}
 */
const scrapeNDTV = async () => {
  try {
    const response = await axios.get('https://www.ndtv.com/topic/disaster', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });

    const $ = cheerio.load(response.data);
    const articles = [];

    $('.news_Itm').each((i, elem) => {
      if (i >= 10) return false; // Limit to 10 articles

      const title = $(elem).find('h2 a').text().trim();
      const link = $(elem).find('h2 a').attr('href');
      const summary = $(elem).find('.newsCont').text().trim();
      const time = $(elem).find('.posted-by').text().trim();

      if (title && link) {
        articles.push({
          source: 'NDTV',
          title,
          link: link.startsWith('http') ? link : `https://www.ndtv.com${link}`,
          summary: summary || 'No summary available',
          published: time || 'Recently',
          region: extractRegion(title + ' ' + summary)
        });
      }
    });

    return articles;
  } catch (error) {
    console.error('Error scraping NDTV:', error.message);
    return [];
  }
};

/**
 * Scrape disaster news from ReliefWeb
 * @returns {Promise<Array>}
 */
const scrapeReliefWeb = async () => {
  try {
    const response = await axios.get('https://reliefweb.int/disasters', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });

    const $ = cheerio.load(response.data);
    const articles = [];

    $('.rw-river-article').each((i, elem) => {
      if (i >= 10) return false; // Limit to 10 articles

      const title = $(elem).find('.rw-river-article__title a').text().trim();
      const link = $(elem).find('.rw-river-article__title a').attr('href');
      const meta = $(elem).find('.rw-meta__item').text().trim();

      if (title && link) {
        articles.push({
          source: 'ReliefWeb',
          title,
          link: link.startsWith('http') ? link : `https://reliefweb.int${link}`,
          summary: 'Disaster alert from ReliefWeb',
          published: meta || 'Recently',
          region: extractRegion(title)
        });
      }
    });

    return articles;
  } catch (error) {
    console.error('Error scraping ReliefWeb:', error.message);
    return [];
  }
};

/**
 * Scrape disaster news from India Today
 * @returns {Promise<Array>}
 */
const scrapeIndiaToday = async () => {
  try {
    const response = await axios.get('https://www.indiatoday.in/topic/natural-disasters', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });

    const $ = cheerio.load(response.data);
    const articles = [];

    $('.detail').each((i, elem) => {
      if (i >= 10) return false; // Limit to 10 articles

      const title = $(elem).find('h2 a').text().trim();
      const link = $(elem).find('h2 a').attr('href');
      const summary = $(elem).find('p').first().text().trim();

      if (title && link) {
        articles.push({
          source: 'India Today',
          title,
          link: link.startsWith('http') ? link : `https://www.indiatoday.in${link}`,
          summary: summary || 'No summary available',
          published: 'Recently',
          region: extractRegion(title + ' ' + summary)
        });
      }
    });

    return articles;
  } catch (error) {
    console.error('Error scraping India Today:', error.message);
    return [];
  }
};

/**
 * Extract region/state name from text
 * @param {string} text
 * @returns {string}
 */
const extractRegion = (text) => {
  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry'
  ];

  const textLower = text.toLowerCase();
  for (const state of indianStates) {
    if (textLower.includes(state.toLowerCase())) {
      return state;
    }
  }

  return 'Nationwide';
};

/**
 * Scrape all disaster news sources
 * @param {string} regionFilter - Optional region filter
 * @returns {Promise<Array>}
 */
export const scrapeDisasterNews = async (regionFilter = null) => {
  try {
    // Scrape all sources in parallel
    const [ndtvArticles, reliefWebArticles, indiaTodayArticles] = await Promise.all([
      scrapeNDTV(),
      scrapeReliefWeb(),
      scrapeIndiaToday()
    ]);

    // Combine all articles
    let allArticles = [
      ...ndtvArticles,
      ...reliefWebArticles,
      ...indiaTodayArticles
    ];

    // Filter by region if provided
    if (regionFilter) {
      const filterLower = regionFilter.toLowerCase();
      allArticles = allArticles.filter(article => {
        const articleText = (article.title + ' ' + article.summary + ' ' + article.region).toLowerCase();
        return articleText.includes(filterLower);
      });
    }

    // Sort by source and limit total results
    return allArticles.slice(0, 30);
  } catch (error) {
    console.error('Error scraping disaster news:', error.message);
    return [];
  }
};

