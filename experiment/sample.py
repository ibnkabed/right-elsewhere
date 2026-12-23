"""Picks the 40 errors for the coverage measurement. Written and run before any of the questions was read.

Source: MaE, Math Misconceptions and Errors (Otero, Druga, Lan; MIT licence), github.com/nancyotero-projects/math-misconceptions
Rule: every example with no image in "Number operations" and "Ratios and proportional reasoning" (MaE06 to MaE28), then 40 of them
drawn by random.Random(2026). Reads data/data.json from standard input:
  gh api -H "Accept: application/vnd.github.raw" repos/nancyotero-projects/math-misconceptions/contents/data/data.json?ref=<COMMIT> | python -I sample.py
"""
import json
import random
import re
import sys
from pathlib import Path

COMMIT = "0b453fd7506f5c77feaa5199688e6ab2b1d7dd34"
rows = []
for item in json.loads(sys.stdin.buffer.read().decode("utf-8")):
    fields = {k.strip().lower(): v for k, v in item.items()}
    number = int(re.search(r"\d+", str(fields["misconception id"])).group())
    if not 6 <= number <= 28:
        continue
    if any("image" in k and v for k, v in fields.items()):
        continue
    rows.append({"mae": number, "example": fields.get("example number"), "misconception": fields["misconception"], "question": fields["question"],
                 "wrong": fields["incorrect answer"], "correct": fields["correct answer"], "source": fields.get("source")})
picked = sorted(random.Random(2026).sample(rows, 40), key=lambda r: (r["mae"], str(r["example"])))
for n, r in enumerate(picked, 1):
    r["n"] = n
out = {"source": "MaE dataset, MIT licence, commit " + COMMIT, "eligible": len(rows), "picked": len(picked), "errors": picked}
Path(__file__).with_name("mae40.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
print(len(rows), "eligible,", len(picked), "picked")
