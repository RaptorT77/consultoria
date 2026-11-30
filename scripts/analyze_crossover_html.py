import requests
import re

r = requests.get('https://xosol.com/leadership/')
html = r.text

# Let's extract the main section containing the leaders
main_match = re.search(r'<main[^>]*>(.*?)</main>', html, re.S)
if main_match:
    main_content = main_match.group(1)
    print('Main length:', len(main_content))

    # Look for section tags or class names inside main
    sections = re.findall(r'<section[^>]*class="([^"]*)"', main_content)
    print('Sections classes:', sections)

    # Look for person cards
    names = re.findall(r'<h[234][^>]*>(.*?)</h[234]>', main_content)
    print('Headings in main:', [re.sub(r'<[^>]+>', '', n).strip() for n in names[:12]])

    # Look at card layout markup sample
    card_samples = re.findall(r'(<div[^>]*class="[^"]*(?:member|person|team|card|profile|col)[^"]*"[^>]*>.*?</div>\s*</div>)', main_content, re.S)
    if card_samples:
        print('\nSample card snippet:\n', card_samples[0][:400])
else:
    print('No <main> found, searching container divs...')
    divs = re.findall(r'<div[^>]*class="([^"]*)"', html[:3000])
    print('Top divs:', divs[:10])
