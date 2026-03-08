// Content script for scraping Balad va Neshan website

// Wait for page to be fully loaded
function waitForPageLoad() {
  return new Promise((resolve) => {
    if (document.readyState === 'complete') {
      resolve();
    } else {
      window.addEventListener('load', resolve);
    }
  });
}

// Wait for element to appear
function waitForElement(selector, timeout = 10000) {
