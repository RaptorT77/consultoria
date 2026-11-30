import requests
import re
from urllib.parse import urljoin

url = 'https://www.hcaa.com.mx/'
headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}

try:
    r = requests.get(url, headers=headers, timeout=20)
    print(f'Status: {r.status_code}')
    html = r.text
    print(f'HTML length: {len(html)}')
    
    with open('scripts/hcaa_raw.html', 'w', encoding='utf-8') as f:
        f.write(html)
        
    css_files = re.findall(r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']([^"\']+)["\']', html, re.I)
    css_files += re.findall(r'<link[^>]+href=["\']([^"\']+)["\'][^>]+rel=["\']stylesheet["\']', html, re.I)
    
    print('Found CSS files:')
    for c in set(css_files):
        full_css_url = urljoin(url, c)
        print(' -', full_css_url)
        
    # Check Google Fonts or custom fonts
    fonts = re.findall(r'fonts\.googleapis\.com[^\'"\s>]+', html)
    print('Fonts in HTML:', set(fonts))
    
except Exception as e:
    print('Error:', e)
