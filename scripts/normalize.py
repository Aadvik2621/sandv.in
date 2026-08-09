"""Rebuild a sanitised HTML fragment as well-formed markup.

Orphan table tags (the RadDock scaffolding the content was wrapped in) are
dropped rather than emitted, because browsers silently discard them during
parsing — which is what broke hydration.
"""
from html.parser import HTMLParser
from html import escape

KEEP = {
    "table", "thead", "tbody", "tfoot", "tr", "td", "th",
    "p", "br", "ul", "ol", "li", "strong", "b", "em", "i",
    "h2", "h3", "h4", "sup", "sub",
}
VOID = {"br"}
KEEP_ATTR = {"colspan", "rowspan"}

TABLE_ONLY = {"thead", "tbody", "tfoot", "tr", "td", "th"}
CELL_PARENT = {"tr"}
ROW_PARENT = {"table", "thead", "tbody", "tfoot"}


class Normalizer(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []
        self.stack = []

    # -- helpers ---------------------------------------------------
    def _open(self, tag):
        return tag in self.stack

    def _open_in_current_table(self, tag):
        """True when `tag` is open inside the innermost table.

        Rows and cells of an enclosing table must not be closed by a row
        starting inside a nested table — that would unwind the nesting.
        """
        for t in reversed(self.stack):
            if t == "table":
                return False
            if t == tag:
                return True
        return False

    def _allowed(self, tag):
        if tag not in TABLE_ONLY:
            return True
        if not self._open("table"):
            return False
        if tag in ("td", "th"):
            return self.stack and self.stack[-1] in CELL_PARENT
        if tag == "tr":
            return self.stack and self.stack[-1] in ROW_PARENT
        return True

    def _close_until(self, tag):
        if tag not in self.stack:
            return False
        while self.stack:
            top = self.stack.pop()
            self.out.append(f"</{top}>")
            if top == tag:
                return True
        return False

    # -- parser hooks ----------------------------------------------
    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        if tag not in KEEP:
            return
        if tag in VOID:
            self.out.append("<br>")
            return

        # A new cell or row implicitly closes the previous one.
        if tag in ("td", "th") and self.stack and self.stack[-1] in ("td", "th"):
            self._close_until(self.stack[-1])
        if tag == "tr" and self._open_in_current_table("tr"):
            self._close_until("tr")

        if not self._allowed(tag):
            return

        kept = " ".join(
            f'{k.lower()}="{escape(v, quote=True)}"'
            for k, v in attrs
            if k.lower() in KEEP_ATTR and v and v.strip() not in ("", "1")
        )
        self.out.append(f"<{tag}{' ' + kept if kept else ''}>")
        self.stack.append(tag)

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag not in KEEP or tag in VOID:
            return
        self._close_until(tag)

    def handle_data(self, data):
        if not data.strip():
            # Preserve a single space between inline runs.
            if self.out and not self.out[-1].endswith(" "):
                self.out.append(" ")
            return
        # Text may not sit directly inside table structure; drop those strays.
        if self.stack and self.stack[-1] in ("table", "thead", "tbody", "tfoot", "tr"):
            return
        self.out.append(escape(data, quote=False))

    def close_all(self):
        while self.stack:
            self.out.append(f"</{self.stack.pop()}>")

    def result(self):
        self.close_all()
        return "".join(self.out)


def normalize(fragment: str) -> str:
    n = Normalizer()
    n.feed(fragment)
    html = n.result()

    import re

    html = re.sub(r"[ \t\xa0]+", " ", html)
    # Remove structures left empty once the scaffolding was dropped.
    for _ in range(6):
        before = html
        html = re.sub(r"<(p|li|ul|ol|h2|h3|h4|strong|b|em|i)>\s*</\1>", "", html)
        html = re.sub(r"<t([dh])(?: [^>]*)?>\s*</t\1>", lambda m: f"<t{m.group(1)}></t{m.group(1)}>", html)
        html = re.sub(r"<tr>\s*</tr>", "", html)
        html = re.sub(r"<(thead|tbody|tfoot)>\s*</\1>", "", html)
        html = re.sub(r"<table>\s*</table>", "", html)
        if html == before:
            break
    return html.strip()


def promote_headers(html: str) -> str:
    """Give data tables a real header row.

    A table qualifies only when it has no <th> of its own, holds at least
    four rows, and every cell of its first row carries text — which is what
    separates a genuine data table from the layout tables these pages nest.
    """
    import re

    out = []
    pos = 0
    depth = 0
    starts = []

    for m in re.finditer(r"</?table>", html):
        if m.group(0) == "<table>":
            if depth == 0:
                starts.append(m.start())
            depth += 1
        else:
            depth -= 1
            if depth == 0 and starts:
                start = starts.pop()
                end = m.end()
                out.append((start, end, html[start:end]))

    if not out:
        return html

    result = []
    for start, end, table in out:
        result.append(html[pos:start])
        pos = end

        rows = re.findall(r"<tr>(.*?)</tr>", table, re.S)
        first = re.match(r"<table>\s*<tr>(.*?)</tr>", table, re.S)
        cells = re.findall(r"<td(?: [^>]*)?>(.*?)</td>", first.group(1), re.S) if first else []

        qualifies = (
            "<th" not in table
            and len(rows) >= 4
            and len(cells) >= 2
            and all(re.sub(r"<[^>]+>", "", c).strip() for c in cells)
        )

        if qualifies:
            head = first.group(0)
            new_head = head.replace("<td", "<th").replace("</td>", "</th>")
            new_head = new_head.replace("<table>", "<table><thead>", 1) + "</thead>"
            table = new_head + table[first.end():]

        result.append(table)

    result.append(html[pos:])
    return "".join(result)
