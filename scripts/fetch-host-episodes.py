#!/usr/bin/env python3
"""List every video of one podcast host's YouTube channel as a CSV.

Usage (needs yt-dlp: pip install yt-dlp):
  python3 scripts/fetch-host-episodes.py @americanenglishpodcast

Writes data/podcast-hosts/<handle>.csv with: number, YouTube id, title,
duration, whether the episode is already in the app, and empty columns
(CEFR, Topic, Keep) to fill in while choosing episodes.
Only metadata is read; no videos are downloaded.
"""
import csv, json, re, subprocess, sys
from pathlib import Path

handle = sys.argv[1].lstrip('@')
root = Path(__file__).resolve().parent.parent
out = subprocess.run(
    ['yt-dlp', '--flat-playlist', '-J', f'https://www.youtube.com/@{handle}/videos'],
    capture_output=True, text=True, check=True,
).stdout
data = json.loads(out)
in_app = set()
for name in ('podcast-data.js', 'listening.js', 'course.js'):
    in_app |= set(re.findall(r"['\"]([\w-]{11})['\"]", (root / name).read_text(encoding='utf-8')))
rows = []
for i, e in enumerate(reversed(data['entries']), 1):  # oldest first
    d = e.get('duration') or 0
    rows.append({
        'n': i,
        'youtube_id': e['id'],
        'title': e.get('title', ''),
        'duration': f'{d // 3600}:{d // 60 % 60:02}:{d % 60:02}' if d >= 3600 else f'{d // 60}:{d % 60:02}',
        'in_app': 'yes' if e['id'] in in_app else '',
        'cefr': '', 'topic': '', 'keep': '',
    })
dest = root / 'data' / 'podcast-hosts' / f'{handle.lower()}.csv'
with dest.open('w', newline='', encoding='utf-8-sig') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0]))
    w.writeheader()
    w.writerows(rows)
print(f"{data.get('channel')}: {len(rows)} videos, {sum(r['in_app'] == 'yes' for r in rows)} already in app -> {dest.relative_to(root)}")
