#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re
import json
import urllib.request
import urllib.parse

# Get homepage
print("Fetching homepage...")
req = urllib.request.Request('https://balad.ir', headers={'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36'})
with urllib.request.urlopen(req, timeout=10) as response:
    html = response.read().decode('utf-8')

# Extract __NEXT_DATA__
match = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.DOTALL)
if match:
    data = json.loads(match.group(1))
    widgets = data.get('props', {}).get('pageProps', {}).get('data', {}).get('widgets', [])
    
    for widget in widgets:
        if widget.get('type') == 'horizontal_list':
            items = widget.get('data', {}).get('items', [])
            if items:
