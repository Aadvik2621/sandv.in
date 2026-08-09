"""Parse the live mega-menu <ul> tree out of the crawled homepage into nested JSON."""
import re, html, json

d = open('/Users/sowmitra/Desktop/Sandv.in/.crawl/home.html', encoding='utf-8', errors='ignore').read()
d = re.sub(r'(?is)<input[^>]*>', '', d)
d = re.sub(r'(?is)<(script|style)[^>]*>.*?</\1>', ' ', d)
i = d.find('MenuControl_C')
j = d.find('RadDockZone1')
seg = d[i:j]

# Isolate the navbar list
k = seg.find('<ul')
seg = seg[k:]

TOKEN = re.compile(r'<ul\b[^>]*>|</ul>|<li\b[^>]*>|</li>|<a\b[^>]*>.*?</a>', re.I | re.S)
HREF = re.compile(r'href="([^"]*)"', re.I)


def clean(t):
    t = re.sub(r'(?is)<[^>]+>', '', t)
    t = html.unescape(t)
    t = re.sub(r'\s+', ' ', t).strip()
    # strip caret glyphs used for dropdown arrows
    return t.strip(' ▾▼>')


root = {'children': []}
stack = [root]          # stack of nodes whose children we are filling
li_stack = []           # current <li> node per depth

for m in TOKEN.finditer(seg):
    tok = m.group(0)
    low = tok[:4].lower()
    if low.startswith('<ul'):
        # a nested ul belongs to the most recent li
        if li_stack and li_stack[-1] is not None:
            stack.append(li_stack[-1])
        else:
            stack.append(stack[-1])
    elif low.startswith('</ul'):
        if len(stack) > 1:
            stack.pop()
    elif low.startswith('<li'):
        node = {'label': None, 'href': None, 'children': []}
        stack[-1]['children'].append(node)
        li_stack.append(node)
    elif low.startswith('</li'):
        if li_stack:
            li_stack.pop()
    elif low.startswith('<a'):
        label = clean(tok)
        href = HREF.search(tok)
        href = href.group(1) if href else '#'
        if li_stack and li_stack[-1] is not None and li_stack[-1]['label'] is None:
            li_stack[-1]['label'] = label
            li_stack[-1]['href'] = href


def prune(nodes):
    out = []
    for n in nodes:
        kids = prune(n['children'])
        if not n['label']:
            out.extend(kids)
            continue
        item = {'label': n['label'], 'href': n['href']}
        if kids:
            item['children'] = kids
        out.append(item)
    return out


tree = prune(root['children'])
print(json.dumps(tree, indent=2, ensure_ascii=False))
