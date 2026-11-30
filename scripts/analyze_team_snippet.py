import requests
import re

r = requests.get('https://xosol.com/leadership/')
html = r.text

# Search for the team-grid-block structure
match = re.search(r'<section[^>]*class="[^"]*team-grid-block[^"]*"[^>]*>(.*?)</section>', html, re.S)
if match:
    snippet = match.group(1)[:1500]
    print('Team grid snippet:\n', snippet)
