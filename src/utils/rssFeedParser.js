// NewsData.io API Utility
const API_KEY = 'pub_84b40088cad74b069f14e3e920ffd385';
const BASE_URL = 'https://newsdata.io/api/1/news';

// Map app categories to NewsData.io categories
const CATEGORY_MAPPING = {
  general: 'top',
  technology: 'technology',
  sports: 'sports',
  business: 'business',
  entertainment: 'entertainment',
  health: 'health',
  science: 'science',
  egypt: 'top' // Special handling for Egypt
};

export const fetchNewsData = async (category, language, nextPage = null) => {
  try {
    let url = `${BASE_URL}?apikey=${API_KEY}&language=${language}`;
    
    // Handle categories
    if (category === 'egypt') {
      url += `&country=eg`;
    } else {
      const apiCategory = CATEGORY_MAPPING[category] || 'top';
      url += `&category=${apiCategory}`;
      
      if (language === 'ar') {
        url += '&country=eg,sa,ae';
      }
    }

    if (nextPage) {
      url += `&page=${nextPage}`;
    }

    console.log(`Fetching news from: ${url}`);
    return await executeFetch(url);

  } catch (error) {
    console.error('Failed to fetch news data:', error);
    throw error;
  }
};

export const searchNews = async (query, language, nextPage = null) => {
  try {
    // q parameter for search, URL encoded
    const encodedQuery = encodeURIComponent(query);
    let url = `${BASE_URL}?apikey=${API_KEY}&language=${language}&q=${encodedQuery}`;

    if (nextPage) {
      url += `&page=${nextPage}`;
    }
    
    console.log(`Searching news with query: ${query}`);
    return await executeFetch(url);
  } catch (error) {
    console.error('Failed to search news:', error);
    throw error;
  }
};

const executeFetch = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.results?.message || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.status !== 'success') {
      throw new Error('API returned error status');
    }

    // Transform to our app's article format
    const articles = data.results.map((item, index) => ({
      id: item.article_id || `news-${Date.now()}-${index}`,
      title: item.title,
      summary: item.description || item.content?.substring(0, 200) || 'Click to read more...',
      imageUrl: item.image_url || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800',
      source: item.source_id || 'NewsData',
      publishedAt: item.pubDate,
      url: item.link,
      author: item.creator ? item.creator[0] : (item.source_id || 'Admin'),
      content: item.content
    }));

    return {
      articles,
      nextPage: data.nextPage
    };
};

// Keep these for backward compatibility if needed, or remove if fully refactoring
export const parseRSSFeed = async (url) => {
  console.warn('parseRSSFeed is deprecated. Use fetchNewsData instead.');
  return [];
};

export const getRSSFeedUrl = (category, language) => {
  return '';
};
