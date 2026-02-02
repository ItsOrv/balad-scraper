// Popup script for Balad va Neshan scraper

let isScraping = false;

// DOM elements
const locationInput = document.getElementById('location');
const businessNameInput = document.getElementById('businessName');
const hasEmailCheckbox = document.getElementById('hasEmail');
const hasWebsiteCheckbox = document.getElementById('hasWebsite');
const categoryInput = document.getElementById('category');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const downloadBtn = document.getElementById('downloadBtn');
const progressSection = document.getElementById('progressSection');
const progressText = document.getElementById('progressText');
