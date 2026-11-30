import os
import re

with open('src/content/siteData.ts', 'r', encoding='utf-8') as f:
    content = f.read()

logos = re.findall(r"logoImage:\s*'([^']+)'", content)
print(f"Total client logoImage entries in siteData: {len(logos)}")
missing = [l for l in logos if not os.path.exists(os.path.join('public', l))]
print(f"Missing files: {len(missing)}")
if missing:
    print("Missing list:", missing)
else:
    print("ALL files exist on disk! Every logoImage points to a valid file.")
