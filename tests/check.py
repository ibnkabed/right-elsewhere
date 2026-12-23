"""Checks every number the site shows. Run: python -I tests/check.py

The formulas below are written apart from site/pairs.js. For each pair they work out the right answer, the answer the slip
gives, the right answer to the counterpart question, and the same for the follow-up question.
"""
import json
import re
import sys
from fractions import Fraction as F
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"


def pct(n):
    return F(str(n)) / 100


# id: (right, slip, right answer of the counterpart, follow-up right, follow-up slip)
FORMULAS = {
    2: (100 * (1 + pct(20)) * (1 - pct(20)), 100 * (1 + pct(20) - pct(20)), 100 + 20 - 20, 200 * (1 + pct(50)) * (1 - pct(50)), 200 * (1 + pct(50) - pct(50))),
    3: (100 * (1 - pct(20)) * (1 - pct(10)), 100 * (1 - pct(30)), 100 - 100 * pct(20) - 100 * pct(10), 200 * (1 - pct(50)) * (1 - pct(20)), 200 * (1 - pct(70))),
    4: (80 / (1 - pct(20)), 80 * (1 + pct(20)), 80 + 80 * pct(20), 30 / (1 - pct(50)), 30 * (1 + pct(50))),
    5: (F(50 - 40, 40) * 100, F(50 - 40, 50) * 100, F(50 - 40, 50) * 100, F(20 - 10, 10) * 100, F(20 - 10, 20) * 100),
    16: (F(30 - 25, 25) * 100, 30 - 25, 30 - 25, F(50 - 40, 40) * 100, 50 - 40),
    18: (pct("0.5") * 200, F("0.5") * 200, F(200, 2), pct("0.2") * 1000, F("0.2") * 1000),
    1: (F(1, 2) + F(1, 3), F(1 + 1, 2 + 3), F(1 + 1, 2 + 3), F(1, 4) + F(1, 2), F(1 + 1, 4 + 2)),
    7: (max(F(1, 6), F(1, 4)), min(F(1, 6), F(1, 4)), F(1, max(6, 4)), max(F(1, 8), F(1, 5)), min(F(1, 8), F(1, 5))),
    11: (6 / F(1, 2), F(6, 2), 6 * F(1, 2), 10 / F(1, 2), F(10, 2)),
    12: (3 * F(2, 5), F(3 * 2, 3 * 5), F(2, 5), 4 * F(2, 9), F(4 * 2, 4 * 9)),
    13: (F("0.3") * F("0.2"), F(3 * 2, 10), F("0.3") * 2, F("0.4") * F("0.2"), F(4 * 2, 10)),
    19: (F(5, 8) - F(1, 4), F(5 - 1, 8 - 4), F(5 - 1, 8 - 4), F(7, 10) - F(1, 5), F(7 - 1, 10 - 5)),
    8: (F(6, 2) * 3, 6 + (3 - 2), 3 + (6 - 2), F(6, 2) * 5, 6 + (5 - 2)),
    9: (F(2, 2 + 3), F(2, 3), F(2, 3), F(3, 3 + 4), F(3, 4)),
    10: (F(240) / (F(120, 60) + F(120, 40)), F(60 + 40, 2), F(60 * 1 + 40 * 1, 2), F(120) / (F(60, 30) + F(60, 20)), F(30 + 20, 2)),
    14: (F(3 * 6, 6), 6 * F(6, 3), 6 * F(6, 3), F(4 * 10, 8), 10 * F(8, 4)),
    15: (5 * 2 * 2, 5 * 2, 5 + 5, 2 * 3 * 3, 2 * 3),
    17: (F(10 * 80 + 30 * 60, 40), F(80 + 60, 2), F(20 * 80 + 20 * 60, 40), F(5 * 90 + 15 * 70, 20), F(90 + 70, 2)),
}
# id: the right answer of the counterpart to each other wrong option, in the order of "more".
MORE = {
    2: (100 * (1 + pct(20)), 100 * (1 - pct(20))), 3: (100 * (1 - pct(20)), 100 * (1 - pct(10))), 4: (80 * (1 - pct(20)), 80 - 20),
    5: (F(110 - 100, 100) * 100, F(50, 40) * 100), 16: (30, F(30, 25) * 100), 18: (pct(5) * 200, pct("0.05") * 200),
    1: (F(1, 2) - F(1, 3), F(1, 3) + F(1, 3)), 7: ("They are equal" if F(2, 8) == F(1, 4) else "",), 11: (F(6, 1), F(1, 2) / 6),
    12: (F(2, 5) / 3, 3 + F(2, 5)), 13: (F("0.3") + F("0.2"), 3 * 2), 19: (F(5, 8) - F(1, 8), F(5, 8) - F(1, 2)),
    8: (F(6, 3) * 2, 6 * 3), 9: (F(3, 2 + 3), F(1, 1 + 1)), 10: (60 - 40, 60 + 40), 14: (F(2 * 3 * 6, 6), 3 * 6),
    15: (5 * 3, F(5 * 2, 2)), 17: (60, F(30 * 80 + 10 * 60, 40)),
}
# The slip in 4/4 and 4/8 is a form as well as a value, so options are compared as written and by value.


def value(text):
    m = re.fullmatch(r"\$?(\d+(?:\.\d+)?(?:/\d+)?)(?:%| mph)?", text)
    return F(m.group(1)) if m else text


def main():
    pairs = json.loads((SITE / "pairs.js").read_text(encoding="utf-8").split("window.PAIRS =", 1)[1].strip().rstrip(";"))
    faults, answers = [], len(pairs) * 5
    if sorted(p["id"] for p in pairs) != sorted(FORMULAS):
        faults.append("the pairs and the formulas do not cover the same ids")
    for p in pairs:
        right, slip, elsewhere, next_right, next_slip = FORMULAS[p["id"]]
        n = p["next"]
        for name, shown, worked in (("right", p["correct"], right), ("slip", p["trap"], slip), ("counterpart", p["trap"], elsewhere),
                                    ("follow-up right", n["correct"], next_right), ("follow-up slip", n["trap"], next_slip)):
            if value(shown) != worked:
                faults.append(f'{p["id"]} {name}: shown {shown}, worked out {worked}')
        for name, part in (("question", p), ("follow-up", n)):
            options = [value(x) for x in (part["correct"], part["trap"], *(part.get("others") or [m["a"] for m in part["more"]]))]
            if len(set(options)) != len(options):
                faults.append(f'{p["id"]} {name}: two options have the same value')
        if len(p["more"]) != len(MORE[p["id"]]):
            faults.append(f'{p["id"]}: a wrong option has no formula')
        for m, worked in zip(p["more"], MORE[p["id"]]):
            answers += 1
            if value(m["a"]) != worked:
                faults.append(f'{p["id"]} other option: shown {m["a"]}, worked out {worked}')
            if p["q"].replace("[", "").replace("]", "").count(m["here"]) < 1 or "[" not in m["elsewhere"]:
                faults.append(f'{p["id"]} {m["a"]}: the difference is not marked')
        if re.search(rf'(?<![\d./]){re.escape(p["correct"].split()[0])}(?![\d./])', p["hint"]):
            faults.append(f'{p["id"]}: the hint gives the answer away')
        if not n.get("slip") or n["slip"] == p["difference"]:
            faults.append(f'{p["id"]}: the follow-up slip has no explanation of its own')
        for name in ("q", "elsewhere"):
            if not re.search(r"\[[^\]]+\]", p[name]):
                faults.append(f'{p["id"]} {name}: nothing marked as different')
    print("\n".join(faults) or f"{len(pairs)} questions, {len(pairs) + answers - len(pairs) * 5} wrong options with a question of their own, {answers} answers checked, no faults")
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
