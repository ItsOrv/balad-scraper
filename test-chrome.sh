#!/bin/bash

echo "=========================================="
echo "بررسی آماده بودن افزونه برای Chrome"
echo "=========================================="
echo ""

# بررسی وجود Chrome
if command -v google-chrome &> /dev/null; then
    echo "✓ Google Chrome پیدا شد"
    CHROME_CMD="google-chrome"
elif command -v chromium &> /dev/null; then
    echo "✓ Chromium پیدا شد"
    CHROME_CMD="chromium"
elif command -v chromium-browser &> /dev/null; then
    echo "✓ Chromium Browser پیدا شد"
    CHROME_CMD="chromium-browser"
else
    echo "⚠ Chrome/Chromium در PATH پیدا نشد"
    echo "  اما می‌توانید به صورت دستی load کنید"
    CHROME_CMD=""
fi

echo ""
