#!/bin/bash

echo "=========================================="
echo "بررسی آماده بودن افزونه برای Chrome"
echo "=========================================="
echo ""

# بررسی وجود Chrome
if command -v google-chrome &> /dev/null; then
