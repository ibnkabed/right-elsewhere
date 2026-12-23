"""The deciding experiment: for each fixed error, a question whose right answer is the student's wrong one.

Run: python -I pairs.py
For every error, code works out three things separately: the right answer, the answer the misconception gives,
and the answer to the counterpart question. A pair is verified only when all three match what is claimed.
"verdict" is the author's judgement of rules (b) and (c) in errors.json: "good" or "weak", with the reason.
"""
import json
import sys
from fractions import Fraction as F
from pathlib import Path

HERE = Path(__file__).resolve().parent


def pair(right, slip, elsewhere, counterpart, difference, verdict="good", why=""):
    return dict(right=right, slip=slip, elsewhere=elsewhere, counterpart=counterpart, difference=difference, verdict=verdict, why=why)


def decimals_as_digits(*numbers):
    """The number whose digits after the point are the larger whole number."""
    return max(numbers, key=lambda s: int(s.split(".")[1]))


PAIRS = {
    1: pair(F(1, 2) + F(1, 3), F(1 + 1, 2 + 3), F(sum([1, 1]), sum([2, 3])),
            "A team won 1 of its 2 games in June and 1 of its 3 games in July. What fraction of all its games did it win?",
            "Games from two months pile into one bigger total. Halves and thirds of the same thing do not."),
    2: pair(100 * F(120, 100) * F(80, 100), 100 + 20 - 20, 100 + 20 - 20,
            "A $100 price goes up $20, then down $20. What is the price now?",
            "Dollars stay the same size. The second 20% is taken from a bigger price."),
    3: pair(100 * F(80, 100) * F(90, 100), 100 * (1 - F(20 + 10, 100)), 100 - 100 * F(20, 100) - 100 * F(10, 100),
            "A $100 jacket is 20% off, plus another 10% off the original price. What do you pay?",
            "10% of the original price is $10. 10% of the sale price is $8."),
    4: pair(80 / F(80, 100), 80 * F(120, 100), 80 + 80 * F(20, 100),
            "A bag costs $80, then its price goes up 20%. What does it cost now?",
            "Here the 20% is 20% of $80. The discount was 20% of the price before it."),
    5: pair(F(50 - 40, 40) * 100, F(50 - 40, 50) * 100, F(50 - 40, 50) * 100,
            "A price falls from $50 to $40. What is the percent decrease?",
            "The same $10, but the percent is always of the price you started from."),
    6: pair(max("0.35", "0.8", key=F), decimals_as_digits("0.35", "0.8"), "0.35" if (0, 35) > (0, 8) else "0.8",
            "An app has version 0.35 and version 0.8. Which one is newer?",
            "Version parts are counted like whole numbers. Decimal places are tenths, then hundredths.",
            "weak", "True, but a student may never have met version numbers."),
    7: pair(max(F(1, 6), F(1, 4)), F(1, max(6, 4)), F(1, max(6, 4)),
            "One pizza is cut into pieces of 1/6, another into pieces of 1/4. Which size gives more pieces?",
            "More pieces means each piece is smaller."),
    8: pair(F(3, 2) * 6, 6 + (3 - 2), 6 + (3 - 2),
            "Mia is 2 and her brother is 3. How old is her brother when Mia is 6?",
            "Ages keep the same gap. A recipe keeps the same ratio."),
    9: pair(F(2, 2 + 3), F(2, 3), F(2, 3),
            "The ratio of boys to girls is 2 to 3. The number of boys is what fraction of the number of girls?",
            "Compared with the girls, or with the whole class?"),
    10: pair(2 / (F(1, 60) + F(1, 40)), F(60 + 40, 2), F(60 * 1 + 40 * 1, 1 + 1),
             "You drive for one hour at 60 mph and one hour at 40 mph. What is your average speed?",
             "Equal times, or equal distances? The slow way back takes longer."),
    11: pair(6 / F(1, 2), F(6, 2), 6 * F(1, 2),
             "What is half of 6?",
             "Half of 6 splits it in two. Dividing by 1/2 asks how many halves fit in 6."),
    12: pair(3 * F(2, 5), F(3 * 2, 3 * 5), F(2, 5),
             "Write 2/5 with 15 as the denominator.",
             "Multiplying top and bottom renames the same amount. It does not make three of it."),
    13: pair(F("0.3") * F("0.2"), F(3 * 2, 10), F("0.3") * 2,
             "What is 0.3 times 2?",
             "Two of them, or two tenths of it? The second is less than 0.3."),
    14: pair(F(3 * 6, 6), F(6, 3) * 6, F(6, 3) * 6,
             "3 workers paint 6 rooms in a day. How many rooms do 6 workers paint in a day at the same pace?",
             "More workers finish more rooms, but need fewer hours."),
    15: pair(5 * 2 * 2, 5 * 2, 5 * 2 * 1,
             "A rectangle has an area of 5 square cm. You double only its length. What is the new area?",
             "Doubling one side doubles the area. Doubling both does it twice."),
    16: pair(F(30 - 25, 25) * 100, 30 - 25, 30 - 25,
             "A pass rate goes from 25% to 30%. By how many percentage points did it grow?",
             "Points are the gap. Percent compares the gap with the 25% you started from."),
    17: pair(F(10 * 80 + 30 * 60, 10 + 30), F(80 + 60, 2), F(20 * 80 + 20 * 60, 20 + 20),
             "20 students average 80 and 20 students average 60. What is the average of all of them?",
             "Equal groups pull equally. A group of 30 pulls harder than a group of 10."),
    18: pair(F("0.5") / 100 * 200, F("0.5") * 200, F("0.5") * 200,
             "What is 0.5 of 200?",
             "0.5 is a half. 0.5% is half of one percent."),
    19: pair(F(5, 8) - F(1, 4), F(5 - 1, 8 - 4), F(5 - 1, 8 - 4),
             "A team won 5 of its 8 games, but only 1 of the first 4. What fraction of the other games did it win?",
             "Games can be taken out of a total. Eighths and quarters are sizes, not counts."),
    20: pair(F(2, 3) * 6, 2 + (6 - 3), 2 + (6 - 3),
             "Ana is 2 when Ben is 3. How old is Ana when Ben is 6?",
             "Ages grow by adding the same amount. Equal fractions grow by multiplying.",
             "weak", "Works, but it is the same idea as pair 8."),
}


def same(value, text):
    return value == text if isinstance(value, str) else F(value) == F(text)


def main():
    errors = json.loads((HERE / "errors.json").read_text(encoding="utf-8"))["errors"]
    verified = good = 0
    for e in errors:
        p = PAIRS[e["id"]]
        checks = {"right": same(p["right"], e["correct"]), "slip": same(p["slip"], e["wrong"]),
                  "elsewhere": same(p["elsewhere"], e["wrong"]), "different": not same(p["right"], e["wrong"])}
        ok = all(checks.values())
        verified += ok
        good += ok and p["verdict"] == "good"
        print(f'{e["id"]:>2} {"ok  " if ok else "FAIL"} {p["verdict"]:<4} {e["wrong"]:>5} | {p["counterpart"]}'
              + ("" if ok else f"  {checks}") + (f'  [{p["why"]}]' if p["why"] else ""))
    print(f"\nverified by code: {verified}/{len(errors)}   good: {good}/{len(errors)}   needed: 16")
    return 0 if good >= 16 else 1


if __name__ == "__main__":
    sys.exit(main())
