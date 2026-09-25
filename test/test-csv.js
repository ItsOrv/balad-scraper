// Test script for CSV export functionality

function exportToCSV(businesses) {
  if (!businesses || businesses.length === 0) {
    return '';
  }

  const headers = [
    'نام کسب‌وکار',
    'آدرس',
    'شماره تلفن',
    'ایمیل',
    'وب‌سایت',
    'دسته‌بندی'
  ];

