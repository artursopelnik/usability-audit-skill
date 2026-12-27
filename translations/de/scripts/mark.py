#!/usr/bin/env python3
"""Puts numbered marks on a screenshot. Needs Python 3 and nothing else.

    python3 mark.py marks.json marked.html

The result is one HTML file with the picture inside. Open it in a browser,
or take a screenshot of it to use it in a report.

marks.json:
{
  "image": "menu.png",
  "lang": "en",
  "marks": [
    {"nr": 1, "severity": 3, "label": "severity 3, major", "title": "Name the page Contact",
     "box": [0.05, 0.60, 0.90, 0.08], "missing": "Contact"}
  ]
}

box      left, top, width, height as fractions of the picture, 0 to 1
label    severity in words, in the language of the report
missing  optional: the word that should be here. Draws a dashed box
"image" is relative to marks.json.
"""
import base64
import html
import json
import mimetypes
import sys
from pathlib import Path

COLOURS = {4: "#b3261e", 3: "#b45309", 2: "#7a6200", 1: "#5f6368"}

CSS = """
*{box-sizing:border-box;margin:0}
body{font:16px/1.4 system-ui,sans-serif;color:#17172b;background:#fff;padding:24px;width:max-content;max-width:100%}
figure{position:relative;display:inline-block}
img{display:block;max-width:100%}
.m{position:absolute;border:3px solid var(--c);border-radius:8px;box-shadow:0 0 0 2px #fff}
.x{border-style:dashed;background:#fff;color:var(--c);font-weight:700;display:flex;align-items:center;justify-content:center}
b{position:absolute;left:-15px;top:-15px;min-width:28px;height:28px;padding:0 6px;border-radius:14px;background:var(--c);color:#fff;border:2px solid #fff;font-size:15px;line-height:24px;text-align:center}
ul{list-style:none;padding:0;margin-top:16px;width:0;min-width:100%}
li{margin-top:6px;text-wrap:balance}
li strong{color:var(--c)}
"""


def fail(text):
    sys.exit(f"mark.py: {text}")


def main():
    if len(sys.argv) != 3:
        fail("usage: python3 mark.py marks.json marked.html")
    source, target = Path(sys.argv[1]), Path(sys.argv[2])
    data = json.loads(source.read_text(encoding="utf-8"))
    picture = source.parent / data["image"]
    kind = mimetypes.guess_type(picture.name)[0] or ""
    if not kind.startswith("image/"):
        fail(f"{picture.name} is not a picture")

    boxes, legend = [], []
    for mark in data["marks"]:
        nr, severity = int(mark["nr"]), int(mark["severity"])
        if severity not in COLOURS:
            fail(f"mark {nr}: severity must be 1 to 4")
        left, top, width, height = (float(n) for n in mark["box"])
        if min(left, top) < 0 or min(width, height) <= 0 or left + width > 1.001 or top + height > 1.001:
            fail(f"mark {nr}: box must lie inside the picture, as fractions from 0 to 1")
        colour = f"--c:{COLOURS[severity]}"
        missing = mark.get("missing")
        place = f"left:{left:.2%};top:{top:.2%};width:{width:.2%};height:{height:.2%}"
        boxes.append(
            f'<div class="m{" x" if missing else ""}" style="{colour};{place}">'
            f"<b>{nr}</b>{html.escape(missing or '')}</div>"
        )
        label = html.escape(str(mark["label"]))
        legend.append(f'<li style="{colour}"><strong>{nr}.</strong> {html.escape(mark["title"])} <strong>({label})</strong></li>')

    inside = base64.b64encode(picture.read_bytes()).decode()
    lang = html.escape(data.get("lang", "en"), quote=True)
    target.write_text(
        f'<!doctype html><html lang="{lang}"><meta charset="utf-8">'
        f"<title>{html.escape(picture.name)}</title><style>{CSS}</style>"
        f'<figure><img alt="" src="data:{kind};base64,{inside}">{"".join(boxes)}</figure>'
        f'<ul>{"".join(legend)}</ul></html>\n',
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
