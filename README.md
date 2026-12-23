# Right Elsewhere

**Your wrong answer is right. Somewhere else.** This page shows a student the question their wrong answer is right for, beside the one they were asked, so they can see what they misread.

### [Try it in your browser](https://ibnkabed.github.io/right-elsewhere/)

Free, no account, works on a phone. Your answers never leave the page.

[Watch the video](https://youtu.be/jINrzB9gUqs) (90 seconds, computer-generated voice).

![Someone answers $100 to "A $100 price goes up 20%, then down 20%". The page shows that $100 is right when the price goes up $20, then down $20.](docs/two-questions.png)

## The problem

A sixth grader worked through five questions here. They were certain about average speed, and they were wrong. An answer key would have said "48 mph" and left them where they were.

A wrong answer like 50 mph isn't random. It is the correct answer to a question that looks almost the same. The student said it better than we had: the second question is the one they thought they had read.

Fractions, percents and ratios are where this happens a lot, and the gap stays open. In 2024, 39% of US eighth graders scored below the Basic level in math ([61% were at or above it](https://www.nationsreportcard.gov/reports/mathematics/2024/g4_8/national-trends/?grade=8)).

## How it works

1. You answer a question and say how sure you are.
2. If you miss it, your answer moves into the question it is right for. The two questions sit side by side.
3. You look for what changed, then the page marks it and shows both workings.
4. You try a new question with the same trap and new numbers.
5. At the end you see what to go over first. Mistakes you were certain about come before guesses.

If the question itself isn't clear, a button gives you a way to think about it without giving the answer away.

![Average speed in dark mode. Driving 60 mph there and 40 mph back takes 2 hours and 3 hours, drawn to scale, so the average is 48 mph and not 50.](docs/average-speed-dark.png)

*The trip that fooled our tester, with the hours drawn to scale.*

There are 18 questions in percents, fractions and decimals, and ratios. All 53 wrong options have a question of their own.

## What we checked

| Question | Result | Evidence |
|---|---|---|
| Can common mistakes be paired this way at all? | 20 of 20 pairs hold up in code. We judged 18 of them convincing, and had set 16 as the bar before writing any. | [errors.json](experiment/errors.json), [pairs.py](experiment/pairs.py) |
| Does it work on mistakes we didn't pick? | 29 of 40, drawn at random from a published dataset before we read them. | [sample.py](experiment/sample.py), [coverage.py](experiment/coverage.py) |
| Are the numbers on the page right? | 125 answers recomputed by separate formulas, no faults. | [check.py](tests/check.py) |
| Does every path work? | 288 paths, no faults, in light and dark, at computer and phone widths. | [walk.js](tests/walk.js) |
| Does a student follow it? | One sixth grader missed all five questions, then got four of the five new ones. A second, younger tester used it alone on their phone and said everything was clear; their answers weren't recorded. | [trials.json](experiment/trials.json) |

The first student also changed the page. Some wrong options had no question of their own, so now they all do. The second round of average speed was explained differently from the first and felt like a new idea, so now both follow the same steps. And when a question wasn't clear, the student just picked something, which is why there is a hint button. On a second visit the font's slashed zeros were confusing, so the zeros are plain now.

## Limits

- Two people have tried it, with no comparison group. That shows where the page fails, not that it teaches.
- Of the 40 published mistakes, 11 have no pair. Most of those are guesses, or steps that no natural question asks for. In two, the student's answer was right and the dataset was wrong.
- Code checks the numbers. Whether a pair follows the student's own thinking is our judgement, and no teacher has reviewed it yet.
- The page asks how sure you are because of [research on confident mistakes](https://pubmed.ncbi.nlm.nih.gov/29781391/). That research did not test this method.
- Other tools also teach from wrong answers. RightOn!, for example, has classes discuss them. What we are trying is the second question.

## Next

Try it with a class, comparing it with an ordinary answer key on new questions a week later. Then ask teachers to add the wrong answers they see most.

## Where to look, by judging criterion

| Criterion | Where |
|---|---|
| Educational problem | [The problem](#the-problem) |
| Creativity and originality | Miss a question in the [live page](https://ibnkabed.github.io/right-elsewhere/). It takes a minute. |
| Quality of the prototype | The live page, and [`site/`](site) |
| Evaluation and planning | [What we checked](#what-we-checked), [Limits](#limits), [Next](#next) |

## Run it yourself

Download the repository and open `site/index.html`. There is nothing to install and it works offline.

To run the checks you need Python 3:

```
python tests/check.py
python experiment/coverage.py
```

## How it was made

Built for [ConstructEd 2026](https://constructed-2026.devpost.com/) with Claude Code, which wrote most of the code, questions and text under the author's direction. No AI runs in the page: every question is fixed and checked. The starting point, teaching from the student's own mistake, comes from the author's earlier private study app. The page, its questions and its checks are new.

## Credits

- Published mistakes: [MaE dataset](https://github.com/nancyotero-projects/math-misconceptions) by Nancy Otero, Stefania Druga and Andrew Lan, MIT ([licence](experiment/mae40-LICENSE.txt)).
- Font: [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) by the Braille Institute, SIL Open Font License ([licence](site/fonts/OFL.txt)). The copies here are changed: the zero has no slash.
- Icon: drawn in PhotoCraft. The full-size originals are in [`design/`](design).
- Everything else: [MIT](LICENSE).
