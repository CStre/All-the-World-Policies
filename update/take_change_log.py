#!/usr/bin/env python3
"""Brings the change log of the game to this website: python3 update/take_change_log.py <folder of the game>
The game's own list is the only one that anybody writes. Its repository is private, so browsers can't read it from there, and this copies
what players may read into data/change_log.json: the numbers, titles and changes, without the numbers of builds. The game is written in
American English and this website in British English, so the words below are changed on the way. Never edit the result by hand."""
import json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
# What the game writes, and what this website does. Endings are kept: "color" also changes "colors" and "colored".
BRITISH = {'color': 'colour', 'harbor': 'harbour', 'armor': 'armour', 'favor': 'favour', 'neighbor': 'neighbour', 'behavior': 'behaviour', 'honor': 'honour', 'rumor': 'rumour',
    'gray': 'grey', 'center': 'centre', 'meter': 'metre', 'theater': 'theatre', 'defense': 'defence', 'optimiz': 'optimis', 'organiz': 'organis', 'realiz': 'realis', 'recogniz': 'recognis',
    'customiz': 'customis', 'minimiz': 'minimis', 'maximiz': 'maximis', 'synchroniz': 'synchronis', 'stabiliz': 'stabilis', 'randomiz': 'randomis', 'visualiz': 'visualis', 'localiz': 'localis',
    'normaliz': 'normalis', 'moderniz': 'modernis', 'analyz': 'analys', 'canceled': 'cancelled', 'canceling': 'cancelling', 'traveling': 'travelling', 'traveled': 'travelled', 'leveling': 'levelling',
    'labeled': 'labelled', 'labeling': 'labelling', 'modeled': 'modelled', 'dialog ': 'dialogue ', 'catalog ': 'catalogue ', 'jewelry': 'jewellery'}
# Endings that look American. A word with one of them that isn't a British one too has to go into the list above.
STRANGE = re.compile(r'\b\w*(?:iz(?:e|es|ed|ing|ation|ations)|yz(?:e|ed|es|ing)|[^u]or(?:ed|ing|s)?)\b', re.I)
FINE = re.compile(r'(size|resize|prize|seize|world|for|or|nor|more|floor|door|major|minor|editor|color|monitor|error|author|visitor|processor|factor|sector|vector|tutor|narrator|cursor|corridor|interior|exterior|motor|anchor|mirror|doctor|actor|director|indicator|operator|generator|ancestor|successor|translator|senior|junior|superior|store|score|explor|shor|restor|ignor|before)', re.I)


def british(text):
    for ours, theirs in BRITISH.items():
        text = re.sub(ours, lambda found: theirs.capitalize() if found[0][0].isupper() else theirs, text, flags=re.I)
    for word in STRANGE.findall(text):
        if not FINE.search(word) and not re.search('our|sor', word):
            print(f'Is "{word}" British? If not, add it to BRITISH in {pathlib.Path(__file__).name}')
    return text


game = pathlib.Path(sys.argv[1])
ours = json.loads((game / 'data/words/changelog.json').read_text(encoding='utf-8'))
taken = [{'version': one['version'], 'title': british(one['title']), 'changes': [[kind, british(text)] for kind, text in one['changes']]} for one in ours]
to = HERE.parent / 'data/change_log.json'
before = to.read_text(encoding='utf-8') if to.exists() else ''
lines = ',\n'.join('\t' + json.dumps(one, ensure_ascii=False) for one in taken)
to.write_text(f'[\n{lines}\n]\n', encoding='utf-8')
print('Nothing new' if to.read_text(encoding='utf-8') == before else f"Up to version {taken[0]['version']}, {len(taken)} in all")
