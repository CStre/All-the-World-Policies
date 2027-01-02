#!/usr/bin/env python3
"""Checks the files of this website against the same rules as the game's: python3 tests/check_files.py

- a file has at most 150 lines and a line of code at most 140 characters, and a folder holds at most 10 files
- every script and style begins with a comment that says what it is for
- every picture that a page names is there, and so is every file that the pages in docs/ and the READMEs name
"""
import collections, json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LINES, WIDE, FILES = 150, 140, 10
CODE = ('.js', '.css', '.py', '.sh')
# One file for each thing of a kind, and the main folder.
MAY_BE_FULL = ('images/flights', 'images/icons', 'data/pages')
# What the documentation names, but is in the game or comes from a tool.
ELSEWHERE = re.compile(r'^(tools/scenes|data/words|docs/versions\.md|node_modules|scenes\.json|app-store/)')

asked = ['git', '-C', ROOT, 'ls-files', '--cached', '--others', '--exclude-standard']
listed = subprocess.run(asked, capture_output=True, text=True, check=True)
files = sorted(one for one in set(listed.stdout.split('\n')) if one and (ROOT / one).exists())
# These stay on the owner's computer, so Git doesn't name them.
local = [ROOT / 'README.md', ROOT / 'CLAUDE.md', *(one for part in ('docs', 'tests', 'tools') for one in (ROOT / part).rglob('*.*'))]
files = sorted({*files, *(str(one.relative_to(ROOT)) for one in local if '__pycache__' not in str(one))})
found = []


def look_at(path):
    text = (ROOT / path).read_text(encoding='utf-8')
    lines = text.split('\n')
    if len(lines) - 1 > LINES:
        found.append(f'{path}: {len(lines) - 1} lines')
    if not path.endswith(CODE):
        return
    found.extend(f'{path}:{number}: {len(line)} characters' for number, line in enumerate(lines, 1) if len(line) > WIDE)
    if not re.match(r'(#!.*\n)?(//|/\*|#|""") ?\S', text):
        found.append(f'{path}: does not say what it is for')


def pictures(part):
    """Every picture in the data of a page, and every still and clip of its flights."""
    if isinstance(part, list):
        for one in part:
            yield from pictures(one)
    elif isinstance(part, dict):
        if 'flight' in part:
            stills = len(part.get('stops', [])) or 2
            for name in [part['flight']['name'] + end for end in (('', '_phone') if part['flight'].get('phone') else ('',))]:
                yield from [f'flights/{name}.mp4', f'flights/{name}_fine.mp4', *(f'flights/{name}_{n + 1}.webp' for n in range(stills))]
        if 'file' in part:
            yield part['file']
        if 'icon' in part:
            yield 'icons/' + part['icon']
        for one in part.values():
            yield from pictures(one)


for path in files:
    if path.endswith(CODE + ('.md', '.html')):
        look_at(path)
    if path.startswith('data/pages/'):
        page = json.loads((ROOT / path).read_text(encoding='utf-8'))
        found.extend(f'{path}: images/{one} is missing' for one in pictures(page) if not (ROOT / 'images' / one).exists())
    if path.endswith('.md'):
        for name in re.findall(r'`([\w./-]+(?:/|\.(?:js|css|json|py|md|html|webp|svg)))`', (ROOT / path).read_text(encoding='utf-8')):
            if not ELSEWHERE.match(name) and not any(('/' + one).find('/' + name) >= 0 for one in files):
                found.append(f'{path}: {name} leads to nothing')
counts = collections.Counter(str(pathlib.PurePosixPath(one).parent) for one in files if not pathlib.PurePosixPath(one).name.startswith('.'))
found.extend(f'{here}/: {count} files' for here, count in counts.items() if count > FILES and here not in MAY_BE_FULL)
print('\n'.join(found) or f'{len(files)} files, all fine')
sys.exit(1 if found else 0)
