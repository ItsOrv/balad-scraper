// Background service worker for managing scraping process

let scrapingState = {
  isScraping: false,
  shouldStop: false,
  count: 0,
  filters: null
};
