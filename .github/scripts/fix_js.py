#!/usr/bin/env python3
"""One-time fix: restore array index sequences eaten from station-master.js.

The deployed JS lost six array-index sequences (bracket-i-bracket) during a
manual content transfer. This script reconstructs them from character codes
so the fix content itself can never be corrupted in transit.
"""
import sys

PATH = 'assets/js/station-master.js'
with open(PATH, encoding='utf-8') as f:
    content = f.read()

# Construct the bracket-i-bracket sequence from character codes.
IDX = chr(91) + 'i' + chr(93)

fixes = [
    # (corrupted, fixed)
    ('out.push(parts); continue', 'out.push(parts' + IDX + '); continue'),
    ('var seg = parts' + chr(10), 'var seg = parts' + IDX + chr(10)),
    ('var node = kids;', 'var node = kids' + IDX + ';'),
    ('var h2 = kids;', 'var h2 = kids' + IDX + ';'),
    ('h2s.offsetTop <= pos) activeId = h2s.id;',
     'h2s' + IDX + '.offsetTop <= pos) activeId = h2s' + IDX + '.id;'),
]

changed = 0
for old, new in fixes:
    count = content.count(old)
    if count:
        content = content.replace(old, new)
        changed += count
        print('fixed %d occurrence(s): %s...' % (count, old[:40]))

if changed:
    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(content)
    print('TOTAL: %d fixes applied' % changed)
else:
    print('No corrupted patterns found - JS already correct')

sys.exit(0)
