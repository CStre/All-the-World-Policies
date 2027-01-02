#!/usr/bin/env python3
"""Brings the change log of the game to this website: python3 tools/take_change_log.py <folder of the game>

The game's own list is the only one that anybody writes. Its repository is private, so browsers can't read it from there. This copies what
players may read into data/change_log.json: the numbers, titles and changes. Never edit that file by hand.
The game is written in American English and this website in British English. british_words.json says what is changed on the way, and the
script names words that may be missing there.
"""
import json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
WORDS = json.loads((HERE / 'british_words.json').read_text(encoding='utf-8'))
AMERICAN = re.compile(r'\b\w*(?:i|y)z(?:e|es|ed|er|ing|ation|ations)\b', re.I)
SAME_IN_BOTH = re.compile('(size|sized|sizes|resizing|prize|prizes|seize|seized)$', re.I)


def british(text):
    """Endings are kept: "color" also changes "colors" and "colored"."""
    for american, ours in WORDS.items():
        text = re.sub(american, lambda found: ours.capitalize() if found[0][0].isupper() else ours, text, flags=re.I)
    for word in AMERICAN.findall(text):
        if not SAME_IN_BOTH.search(word):
            print(f'Is "{word}" British? If not, add it to tools/british_words.json')
    return text


def main():
    versions = json.loads((pathlib.Path(sys.argv[1]) / 'data/words/changelog.json').read_text(encoding='utf-8'))
    lines = []
    for one in versions:
        changes = [[kind, british(text)] for kind, text in one['changes']]
        lines.append('\t' + json.dumps({'version': one['version'], 'title': british(one['title']), 'changes': changes}, ensure_ascii=False))
    to = HERE.parent / 'data/change_log.json'
    before, now = to.read_text(encoding='utf-8') if to.exists() else '', '[\n' + ',\n'.join(lines) + '\n]\n'
    to.write_text(now, encoding='utf-8')
    print('Nothing new' if now == before else f"Up to version {versions[0]['version']}, {len(versions)} in all")


main()
