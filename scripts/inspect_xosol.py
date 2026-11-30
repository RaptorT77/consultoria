import requests
import re

url = 'https://xosol.com/leadership/'
headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}

try:
    r = requests.get(url, headers=headers, timeout=10)
    print(f'Status: {r.status_code}')
    html = r.text

    # Extract title
    title_m = re.search(r'<title>(.*?)</title>', html, re.I | re.S)
    print('Title:', title_m.group(1).strip() if title_m else '')

    # Search for Google fonts / Adobe fonts
    font_links = re.findall(r'<link[^>]+fonts[^>]+>', html, re.I)
    print('\nFont links:')
    for fl in font_links:
        print(' -', fl)

    # Search for font-family
    fonts = set(re.findall(r'font-family:\s*([^;}"]+)', html, re.I))
    print('\nFont families:')
    for f in list(fonts)[:10]:
        print(' -', f.strip())

    # Look for CSS stylesheets
    css_links = re.findall(r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']([^"\']+)["\']', html, re.I)
    print('\nCSS Stylesheets:')
    for c in css_links[:5]:
        print(' -', c)

    # Print main headings
    headings = re.findall(r'<h[1-3][^>]*>(.*?)</h[1-3]>', html, re.I | re.S)
    print('\nHeadings:')
    for h in headings[:8]:
        clean_h = re.sub(r'<[^>]+>', '', h).strip()
        print(' -', clean_h)

except Exception as e:
    print('Error:', e)
