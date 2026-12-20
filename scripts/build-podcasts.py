"""Compile the curated link catalog for offline navigation. No network access."""
import csv
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
topics = {
    'Basic vocabulary', 'Daily conversation', 'Slow American English',
    'Simple pronunciation', 'American expressions', 'Real-life conversations',
    'Workplace English', 'Storytelling', 'Business & technology',
    'Complex vocabulary', 'Native conversations', 'Interviews & debates',
}
groups, episodes, seen = [], [], set()
with (root / 'podcasts.csv').open(encoding='utf-8-sig') as source:
    for row in csv.DictReader(source):
        if row['Topic'] not in topics or row['Unit'] in topics:
            raise ValueError(f"Check Unit and Topic in step {row['Step']}")
        video = row['YouTube'].removeprefix('https://www.youtube.com/watch?v=')
        if not re.fullmatch(r'[\w-]{11}', video) or video in seen:
            raise ValueError(row['YouTube'])
        seen.add(video)
        group = [row[k] for k in ('Unit', 'Phrase', 'Meaning (BN)', 'Question')]
        if group not in groups:
            groups.append(group)
        episodes.append([video, *[row[k] for k in (
            'Duration', 'Channel', 'Title', 'Overview (BN)', 'Word', 'Meaning',
            'Host', 'Category', 'CEFR', 'Topic')], int(row['Order']), groups.index(group)])

with (root / 'podcast-data.js').open('w') as out:
    out.write('// Generated from podcasts.csv by scripts/build-podcasts.py\n')
    for name, data in [('podcastGroups', groups), ('podcastData', episodes)]:
        out.write(f'const {name} = [\n')
        for item in data:
            out.write('  ' + json.dumps(item, ensure_ascii=False) + ',\n')
        out.write(']\n')
