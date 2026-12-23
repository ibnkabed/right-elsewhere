"""Coverage on 40 published errors we did not choose (mae40.json, drawn by sample.py).

Run: python -I coverage.py
Any number is the answer to some question, so a matching number is not enough. A counterpart counts only when the student's own
steps are the right steps for it. Code checks that the student's answer, worked out by those steps, equals the counterpart's
answer, worked out on its own, and that it is not the answer to the original question. Whether the steps are "the student's own"
is our judgement; every pair is listed here so that anyone can disagree.
"""
import json
import sys
from fractions import Fraction as F
from pathlib import Path

HERE = Path(__file__).resolve().parent

# n: (counterpart question, its answer, the student's steps, the right answer to the original question)
SAME_STEPS = {
    3: ("What is half of 4/8?", F(4, 8) / 2, F(4 // 2, 8), F(4, 8)),
    4: ("What is half of 6/8?", F(6, 8) / 2, F(6 // 2, 8), F(6, 8)),
    5: ("A team won 5 of 12 games, then 3 of 8. What fraction of all its games did it win?", F(8, 20), F(5 + 3, 12 + 8), F(5, 12) + F(3, 8)),
    6: ("Add 1/4 + 1/4.", F(1, 4) * 2, F(1 + 1, 4), F(1, 2) + F(1, 4)),
    7: ("Add 2/10 + 1/10.", F(2, 10) + F(1, 10), F(2 + 1, 10), F(2, 5) + F(1, 2)),
    8: ("Add 3/15 + 1/15.", F(3, 15) + F(1, 15), F(3 + 1, 15), F(3, 5) + F(1, 3)),
    9: ("Add 3/4 + 1/4.", F(3, 4) + F(1, 4), F(3 + 1, 4), F(3, 4) + F(1, 2)),
    10: ("Solve 3x + 1 = 7.", F(6, 3), F(7 - 1, 3), 7 - F(1, 3)),
    15: ("Write 2/3 with 9 as the denominator.", F(2, 3), F(2 * 3, 3 * 3), F(2, 3) * 3),
    16: ("Write 4/5 with 10 as the denominator.", F(4, 5), F(4 * 2, 5 * 2), F(4, 5) * 2),
    18: ("6/8 divided by 2/4", F(6, 8) / F(2, 4), F(6 // 2, 10 // 4), F(6, 10) / F(2, 4)),
    19: ("6/4 divided by 3/2", F(6, 4) / F(3, 2), F(7 // 3, 5 // 2), F(7, 5) / F(3, 2)),
    20: ("3/8 divided by 2/3", F(3, 8) / F(2, 3), F(3, 2) * F(3, 8), F(2, 3) / F(3, 8)),
    21: ("0.08 + 0.04", F("0.08") + F("0.04"), F(8 + 4, 100), F("0.8") + F("0.4")),
    22: ("$4 + $.35", 4 + F("0.35"), F("4.35"), 4 - F("0.35")),
    23: ("87 + 0.31", 87 + F("0.31"), F("87.31"), 87 - F("0.31")),
    24: ("4 - -3", 4 - (-3), 4 + 3, 4 + -3),
    26: ("0.67 * 3", F("0.67") * 3, F(67 * 3, 100), F("6.7") * 3),
    27: ("21.8 * 4", F("21.8") * 4, F(218 * 4, 10), F("21.8") * F("0.4")),
    28: ("4.5 * 10", F("4.5") * 10, F(45), F("4.5") * F("0.1")),
    29: ("296 - 41", 296 - 41, 200 + (9 - 4) * 10 + (6 - 1), 241 - 96),
    30: ("An advertiser with $10,000 buys the 7 long and 12 short commercials one by one. What is left in the account?",
         10000 - 11523, 10000 - (1089 * 7 + 325 * 12), 1089 * 7 + 325 * 12 - 10000),
    31: ("Gas costs $1.13 per gallon and a coupon takes 5 cents off the whole bill. What do 5 gallons cost?",
         5 * F("1.13") - F("0.05"), F("5.65") - F("0.05"), 5 * (F("1.13") + F("0.05"))),
    32: ("Adrian has conquered 6 giants, which is one-fifth of them. How many giants are there?", 6 * 5, 6 / F(1, 5), 6 / F(2, 5)),
    35: ("If 5/24 = x/8, find x.", F(5, 24) * 8, F(5 * 8, 24), F(5, 8) * 24),
    36: ("What is 3 + 4/2?", 3 + F(4, 2), F(4, 2) + 3, F(3 + 4, 2)),
    38: ("How many fifths are in 6 2/5?", (6 + F(2, 5)) * 5, 6 * 5 + 2, 6 / F(2, 5)),
    39: ("Rachel is paid $5.00 for the day plus $5.00 for each quart. She earned $17.00. How many quarts did she shell?",
         F(17 - 5, 5), F(12, 5), F(120, 4)),
    40: ("How many green balls are there, and how many balls in all?", (25, 25 + 35), (25, 60), (5, 12)),
}

NONE = {
    1: "a guess, so there are no steps to match", 13: "the digits are written side by side, which no question asks for",
    14: "the digits are written side by side, which no question asks for", 33: "answered without working, by the dataset's own note",
    2: "4/9 to 2/3 is right for a square root, but the student was guessing", 11: "only a contrived question fits these steps",
    12: "only a contrived question fits these steps", 25: "8 + -3 gives 5, but the student's rule about signs is not what makes it right",
    37: "the written answer can be read in two ways", 17: "the student's answer is right: 2/3 equals the listed 8/12",
    34: "the student's answer is right: 4 quarters",
}


def main():
    errors = json.loads((HERE / "mae40.json").read_text(encoding="utf-8"))["errors"]
    faults = [n for n in range(1, 41) if (n in SAME_STEPS) == (n in NONE)]
    for e in errors:
        n = e["n"]
        if n in NONE:
            print(f"{n:>2} no  | {NONE[n]}")
            continue
        question, answer, steps, right = SAME_STEPS[n]
        ok = answer == steps and answer != right
        faults += [] if ok else [n]
        print(f'{n:>2} {"yes " if ok else "FAIL"}| {question}')
    print(f"\ncovered: {len(SAME_STEPS)} of {len(errors)}   not covered: {len(NONE)}   faults: {faults}")
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
