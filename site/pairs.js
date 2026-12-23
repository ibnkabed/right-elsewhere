// Every question the site shows. The part after "=" is plain JSON, so tests/check.py reads this same file.
// [square brackets] mark the words that differ between two questions. "more" holds the other wrong options: "here" is the part of
// "q" that differs from that option's own question.
window.PAIRS = [
 {
  "id": 2,
  "topic": "percents",
  "skill": "Percent up, then down",
  "q": "A $100 price goes [up 20%, then down 20%]. What is the price now?",
  "correct": "$96",
  "trap": "$100",
  "work": "$100 plus 20% is $120. 20% of $120 is $24, which leaves $96.",
  "elsewhere": "A $100 price goes [up $20, then down $20]. What is the price now?",
  "elsewhereWork": "$100 + $20 - $20 = $100.",
  "difference": "Dollars stay the same size. The second 20% is taken from a bigger price, so it takes more away.",
  "next": {
   "q": "A $200 phone goes up 50%, then down 50%. What is the price now?",
   "correct": "$150",
   "trap": "$200",
   "others": [
    "$100",
    "$250"
   ],
   "work": "$200 plus 50% is $300. Half of $300 is $150.",
   "slip": "The second 50% is half of $300, not half of $200, so it takes more away."
  },
  "hint": "Do it in two steps. Find the price after it goes up, then take 20% off that new price.",
  "more": [
   {
    "a": "$120",
    "here": "up 20%, then down 20%",
    "elsewhere": "A $100 price goes [up 20%]. What is the price now?",
    "work": "20% of $100 is $20, and $100 + $20 = $120.",
    "difference": "The second question stops after the rise. The first question comes down again."
   },
   {
    "a": "$80",
    "here": "up 20%, then down 20%",
    "elsewhere": "A $100 price goes [down 20%]. What is the price now?",
    "work": "20% of $100 is $20, and $100 - $20 = $80.",
    "difference": "The second question only goes down. The first question went up to $120 first, so it came down from a higher price."
   }
  ]
 },
 {
  "id": 3,
  "topic": "percents",
  "skill": "One discount after another",
  "q": "A $100 jacket is 20% off, then another 10% off [the sale price]. What do you pay?",
  "correct": "$72",
  "trap": "$70",
  "work": "20% off $100 is $80. 10% of $80 is $8, which leaves $72.",
  "elsewhere": "A $100 jacket is 20% off, plus another 10% off [the original price]. What do you pay?",
  "elsewhereWork": "$100 - $20 - $10 = $70.",
  "difference": "10% of the original price is $10. 10% of the sale price is only $8.",
  "next": {
   "q": "A $200 coat is 50% off, then another 20% off the sale price. What do you pay?",
   "correct": "$80",
   "trap": "$60",
   "others": [
    "$100",
    "$120"
   ],
   "work": "Half of $200 is $100. 20% of $100 is $20, which leaves $80.",
   "slip": "$60 takes the 20% from the first price, $200. It should come off the sale price, $100."
  },
  "hint": "Do it in two steps. Find the sale price, then take 10% off that.",
  "more": [
   {
    "a": "$80",
    "here": "20% off, then another 10% off the sale price",
    "elsewhere": "A $100 jacket is [20% off]. What do you pay?",
    "work": "20% of $100 is $20, and $100 - $20 = $80.",
    "difference": "The second question has a single discount. The first question still has 10% to come off."
   },
   {
    "a": "$90",
    "here": "20% off, then another 10% off the sale price",
    "elsewhere": "A $100 jacket is [10% off]. What do you pay?",
    "work": "10% of $100 is $10, and $100 - $10 = $90.",
    "difference": "The second question uses only the second discount. The first question takes 20% off first."
   }
  ]
 },
 {
  "id": 4,
  "topic": "percents",
  "skill": "Undoing a discount",
  "q": "[After 20% off], a bag costs $80. What did it cost [before]?",
  "correct": "$100",
  "trap": "$96",
  "work": "$80 is 80% of the old price, and $80 / 0.8 = $100.",
  "elsewhere": "A bag costs $80, [then its price goes up 20%]. What does it cost [now]?",
  "elsewhereWork": "20% of $80 is $16, and $80 + $16 = $96.",
  "difference": "In the second question, the 20% is 20% of $80. The discount was 20% of the price before it, which was bigger.",
  "next": {
   "q": "After 50% off, a game costs $30. What did it cost before?",
   "correct": "$60",
   "trap": "$45",
   "others": [
    "$15",
    "$80"
   ],
   "work": "$30 is half of the old price, so the old price was $60.",
   "slip": "$45 adds half of $30. The discount was half of the old price, which was bigger."
  },
  "hint": "You know the price at the end. The question asks for the price at the start.",
  "more": [
   {
    "a": "$64",
    "here": "After 20% off, a bag costs $80. What did it cost before",
    "elsewhere": "[A bag costs $80, then it is 20% off. What does it cost now]?",
    "work": "20% of $80 is $16, and $80 - $16 = $64.",
    "difference": "In the second question, $80 is the price before the discount. In the first it is the price after."
   },
   {
    "a": "$60",
    "here": "After 20% off, a bag costs $80. What did it cost before",
    "elsewhere": "[A bag costs $80, then it is $20 off. What does it cost now]?",
    "work": "$80 - $20 = $60.",
    "difference": "The second question takes away $20. The first question is about 20%, and it asks for the older, higher price."
   }
  ]
 },
 {
  "id": 5,
  "topic": "percents",
  "skill": "Percent of which number",
  "q": "A price [rises from $40 to $50]. What is the percent [increase]?",
  "correct": "25%",
  "trap": "20%",
  "work": "The change is $10, and $10 is 25% of the starting $40.",
  "elsewhere": "A price [falls from $50 to $40]. What is the percent [decrease]?",
  "elsewhereWork": "The change is $10, and $10 is 20% of the starting $50.",
  "difference": "It is the same $10 both times. The percent is always of the price you started from.",
  "next": {
   "q": "A club grows from 10 members to 20. What is the percent increase?",
   "correct": "100%",
   "trap": "50%",
   "others": [
    "10%",
    "200%"
   ],
   "work": "The change is 10 members, and 10 is 100% of the starting 10.",
   "slip": "50% compares the 10 new members with 20, where the club ended. Compare them with 10, where it started."
  },
  "hint": "Find how many dollars the price changed. Then ask what part of the old price that is.",
  "more": [
   {
    "a": "10%",
    "here": "$40 to $50",
    "elsewhere": "A price rises from [$100 to $110]. What is the percent increase?",
    "work": "The change is $10, and $10 is 10% of $100.",
    "difference": "A $10 rise is 10% only when you start from $100."
   },
   {
    "a": "125%",
    "here": "What is the percent increase",
    "elsewhere": "A price rises from $40 to $50. [The new price is what percent of the old one]?",
    "work": "$50 / $40 = 1.25, which is 125%.",
    "difference": "125% counts the whole new price. The increase is only the part above 100%."
   }
  ]
 },
 {
  "id": 16,
  "topic": "percents",
  "skill": "Percent or percentage points",
  "q": "A pass rate goes from 25% to 30%. By what [percent] did it grow?",
  "correct": "20%",
  "trap": "5%",
  "work": "It grew by 5 points, and 5 is 20% of the starting 25.",
  "elsewhere": "A pass rate goes from 25% to 30%. By how many [percentage points] did it grow?",
  "elsewhereWork": "30 - 25 = 5 percentage points.",
  "difference": "Points are the gap. Percent compares the gap with where you started.",
  "next": {
   "q": "Support for a plan goes from 40% to 50%. By what percent did it grow?",
   "correct": "25%",
   "trap": "10%",
   "others": [
    "20%",
    "90%"
   ],
   "work": "It grew by 10 points, and 10 is 25% of the starting 40.",
   "slip": "10 is the gap in points. Percent compares that gap with the starting 40."
  },
  "hint": "The rate went up by a few points. Compare those points with the 25 it started from.",
  "more": [
   {
    "a": "30%",
    "here": "By what percent did it grow",
    "elsewhere": "A pass rate goes from 25% to 30%. [What is the pass rate now]?",
    "work": "It ends at 30%.",
    "difference": "The second question asks where the rate ended. The first question asks how much it grew."
   },
   {
    "a": "120%",
    "here": "By what percent did it grow",
    "elsewhere": "A pass rate goes from 25% to 30%. [The new rate is what percent of the old one]?",
    "work": "30 / 25 = 1.2, which is 120%.",
    "difference": "120% counts the whole new rate. The growth is only the part above 100%."
   }
  ]
 },
 {
  "id": 18,
  "topic": "percents",
  "skill": "Percents smaller than 1",
  "q": "What is [0.5%] of 200?",
  "correct": "1",
  "trap": "100",
  "work": "1% of 200 is 2, and half of that is 1.",
  "elsewhere": "What is [0.5] of 200?",
  "elsewhereWork": "0.5 is a half, and half of 200 is 100.",
  "difference": "0.5 is a half. 0.5% is half of one percent, a hundred times smaller.",
  "next": {
   "q": "What is 0.2% of 1000?",
   "correct": "2",
   "trap": "200",
   "others": [
    "20",
    "0.2"
   ],
   "work": "1% of 1000 is 10, and two tenths of that is 2.",
   "slip": "200 is 0.2 of 1000. 0.2% is a hundred times smaller."
  },
  "hint": "Find one percent of 200 first. Then think what half of that would be.",
  "more": [
   {
    "a": "10",
    "here": "0.5%",
    "elsewhere": "What is [5%] of 200?",
    "work": "1% of 200 is 2, and five of those make 10.",
    "difference": "5% is ten times as much as 0.5%."
   },
   {
    "a": "0.1",
    "here": "0.5%",
    "elsewhere": "What is [0.05%] of 200?",
    "work": "1% of 200 is 2, and 0.05 of that is 0.1.",
    "difference": "0.05% is ten times smaller than 0.5%."
   }
  ]
 },
 {
  "id": 1,
  "topic": "fractions",
  "skill": "Adding fractions",
  "q": "What is [1/2 + 1/3]?",
  "correct": "5/6",
  "trap": "2/5",
  "work": "Cut both into sixths: 3/6 + 2/6 = 5/6.",
  "elsewhere": "A team won [1 of its 2 games] in June and [1 of its 3 games] in July. What fraction of all its games did it win?",
  "elsewhereWork": "1 + 1 = 2 wins, out of 2 + 3 = 5 games.",
  "difference": "Games pile up into a bigger total. A half and a third are parts of the same one thing, so the total stays one.",
  "next": {
   "q": "What is 1/4 + 1/2?",
   "correct": "3/4",
   "trap": "2/6",
   "others": [
    "1/8",
    "1/6"
   ],
   "work": "Cut both into quarters: 1/4 + 2/4 = 3/4.",
   "slip": "2/6 adds the tops and the bottoms, as if these were games won. They are parts of the same one thing."
  },
  "hint": "Think of one cake. You take half of it, then a third of the same whole cake.",
  "more": [
   {
    "a": "1/6",
    "here": "+",
    "elsewhere": "What is 1/2 [-] 1/3?",
    "work": "3/6 - 2/6 = 1/6.",
    "difference": "The second question takes a third away. The first question adds it."
   },
   {
    "a": "2/3",
    "here": "1/2",
    "elsewhere": "What is [1/3] + 1/3?",
    "work": "Two thirds, 2/3.",
    "difference": "Thirds can be counted together. A half is not a third, so first cut both into pieces of one size."
   }
  ]
 },
 {
  "id": 7,
  "topic": "fractions",
  "skill": "Comparing fractions",
  "q": "Which [is larger], 1/6 or 1/4?",
  "correct": "1/4",
  "trap": "1/6",
  "work": "Share something among 4 and each part is bigger than when you share it among 6.",
  "elsewhere": "One pizza is cut into pieces of 1/6, another into pieces of 1/4. Which size [gives more pieces]?",
  "elsewhereWork": "Pieces of 1/6 give 6 pieces. Pieces of 1/4 give 4.",
  "difference": "More pieces means each piece is smaller.",
  "next": {
   "q": "Which is larger, 1/8 or 1/5?",
   "correct": "1/5",
   "trap": "1/8",
   "others": [
    "They are equal"
   ],
   "work": "Sharing among 5 leaves bigger parts than sharing among 8.",
   "slip": "8 is the bigger number, but sharing among more makes each part smaller."
  },
  "hint": "Think of two cakes of the same size. One is cut into 6 equal pieces, the other into 4.",
  "more": [
   {
    "a": "They are equal",
    "here": "1/6",
    "elsewhere": "Which is larger, [2/8] or 1/4?",
    "work": "Cut 1/4 in two and you have 2/8. Same amount.",
    "difference": "Two pieces of 1/8 make 1/4. One piece of 1/6 does not."
   }
  ]
 },
 {
  "id": 11,
  "topic": "fractions",
  "skill": "Dividing by a fraction",
  "q": "What is 6 [divided by 1/2]?",
  "correct": "12",
  "trap": "3",
  "work": "Two halves fit in each 1, so 6 holds 12 halves.",
  "elsewhere": "What is [half of] 6?",
  "elsewhereWork": "6 split in two is 3.",
  "difference": "Half of 6 splits it in two. Dividing by 1/2 asks how many halves fit inside 6.",
  "next": {
   "q": "What is 10 divided by 1/2?",
   "correct": "20",
   "trap": "5",
   "others": [
    "10",
    "1/20"
   ],
   "work": "Two halves fit in each 1, so 10 holds 20 halves.",
   "slip": "5 is half of 10. Dividing by 1/2 asks how many halves fit inside 10."
  },
  "hint": "You have 6 cakes. How many half cakes can you cut from them?",
  "more": [
   {
    "a": "6",
    "here": "1/2",
    "elsewhere": "What is 6 divided by [1]?",
    "work": "6 holds 6 ones.",
    "difference": "Whole ones fit in 6 times. Halves are smaller, so more of them fit."
   },
   {
    "a": "1/12",
    "here": "6 divided by 1/2",
    "elsewhere": "What is [1/2 divided by 6]?",
    "work": "A half shared by 6 is 1/12 each.",
    "difference": "The order is swapped. The second question shares a half among 6. The first question asks how many halves are in 6."
   }
  ]
 },
 {
  "id": 12,
  "topic": "fractions",
  "skill": "Multiplying a fraction",
  "q": "What is [3 times] 2/5?",
  "correct": "6/5",
  "trap": "6/15",
  "work": "2/5 + 2/5 + 2/5 = 6/5. The pieces are still fifths.",
  "elsewhere": "Write 2/5 with [15 as the denominator].",
  "elsewhereWork": "Cut every fifth into 3 smaller pieces: 6/15, the same amount as 2/5.",
  "difference": "Multiplying the top and the bottom gives the same amount a new name. It does not make three of it.",
  "next": {
   "q": "What is 4 times 2/9?",
   "correct": "8/9",
   "trap": "8/36",
   "others": [
    "2/36",
    "6/13"
   ],
   "work": "Four lots of 2 ninths are 8 ninths.",
   "slip": "8/36 is 2/9 with a new name. It is still the same amount, not four of it."
  },
  "hint": "Take 2/5 of a cake, and do that three times.",
  "more": [
   {
    "a": "2/15",
    "here": "3 times 2/5",
    "elsewhere": "What is [2/5 divided by 3]?",
    "work": "Cut every fifth into 3 and take one share: 2/15.",
    "difference": "The second question shares 2/5 among three. The first question takes 2/5 three times."
   },
   {
    "a": "17/5",
    "here": "times",
    "elsewhere": "What is 3 [plus] 2/5?",
    "work": "3 is 15/5, and 15/5 + 2/5 = 17/5.",
    "difference": "The second question has 3 whole ones and a bit more. The first question has three lots of 2/5."
   }
  ]
 },
 {
  "id": 13,
  "topic": "fractions",
  "skill": "Multiplying decimals",
  "q": "What is 0.3 times [0.2]?",
  "correct": "0.06",
  "trap": "0.6",
  "work": "3 tenths times 2 tenths is 6 hundredths.",
  "elsewhere": "What is 0.3 times [2]?",
  "elsewhereWork": "Two lots of 0.3 make 0.6.",
  "difference": "Two of 0.3 is more than 0.3. Two tenths of 0.3 is only a small part of it.",
  "next": {
   "q": "What is 0.4 times 0.2?",
   "correct": "0.08",
   "trap": "0.8",
   "others": [
    "0.6",
    "8"
   ],
   "work": "4 tenths times 2 tenths is 8 hundredths.",
   "slip": "0.8 is two of 0.4. Two tenths of 0.4 is only a small part of it."
  },
  "hint": "0.2 is two tenths. You want two tenths of 0.3, so expect less than 0.3.",
  "more": [
   {
    "a": "0.5",
    "here": "times",
    "elsewhere": "What is 0.3 [plus] 0.2?",
    "work": "3 tenths and 2 tenths make 5 tenths.",
    "difference": "The second question adds them. The first question takes only two tenths of 0.3."
   },
   {
    "a": "6",
    "here": "0.3 times 0.2",
    "elsewhere": "What is [3 times 2]?",
    "work": "Three lots of 2 make 6.",
    "difference": "3 is ten times 0.3, and 2 is ten times 0.2, so this is a hundred times bigger."
   }
  ]
 },
 {
  "id": 19,
  "topic": "fractions",
  "skill": "Subtracting fractions",
  "q": "What is [5/8 - 1/4]?",
  "correct": "3/8",
  "trap": "4/4",
  "work": "1/4 is 2/8, and 5/8 - 2/8 = 3/8.",
  "elsewhere": "A team won [5 of its 8 games], but only [1 of the first 4]. What fraction of the other games did it win?",
  "elsewhereWork": "5 - 1 = 4 wins, in 8 - 4 = 4 games.",
  "difference": "Games can be taken out of a total. Eighths and quarters are sizes of pieces, not a count of them.",
  "next": {
   "q": "What is 7/10 - 1/5?",
   "correct": "1/2",
   "trap": "6/5",
   "others": [
    "6/10",
    "3/10"
   ],
   "work": "1/5 is 2/10, and 7/10 - 2/10 = 5/10, which is 1/2.",
   "slip": "6/5 takes the top from the top and the bottom from the bottom, as if these were games. They are sizes of pieces."
  },
  "hint": "Think of one cake. Take a quarter of it away from five eighths. Use pieces of one size first.",
  "more": [
   {
    "a": "4/8",
    "here": "1/4",
    "elsewhere": "What is 5/8 - [1/8]?",
    "work": "5 eighths take away 1 eighth leaves 4 eighths.",
    "difference": "1/4 is as big as two eighths, not one."
   },
   {
    "a": "1/8",
    "here": "1/4",
    "elsewhere": "What is 5/8 - [1/2]?",
    "work": "1/2 is 4/8, and 5/8 - 4/8 = 1/8.",
    "difference": "A half is four eighths. A quarter is only two."
   }
  ]
 },
 {
  "id": 8,
  "topic": "ratios",
  "skill": "Scaling a recipe",
  "q": "A pink paint uses [2 cups of red for every 3 cups of white]. How much white goes with 6 cups of red?",
  "correct": "9",
  "trap": "7",
  "work": "6 cups of red is 3 times as much, so white is 3 times 3, which is 9 cups.",
  "elsewhere": "[Mia is 2 and her brother is 3.] How old is her brother when Mia is 6?",
  "elsewhereWork": "He is always 1 year older, so he is 7.",
  "difference": "Ages keep the same gap. A recipe keeps the same ratio.",
  "next": {
   "q": "You cook 2 cups of rice with every 5 cups of water. How much water goes with 6 cups of rice?",
   "correct": "15",
   "trap": "9",
   "others": [
    "10",
    "12"
   ],
   "work": "6 cups of rice is 3 times as much, so water is 3 times 5, which is 15 cups.",
   "slip": "9 keeps the gap of 3 cups. A recipe keeps the same ratio."
  },
  "hint": "How many times bigger is 6 cups than 2 cups? The white grows the same number of times.",
  "more": [
   {
    "a": "4",
    "here": "How much white goes with 6 cups of red",
    "elsewhere": "A pink paint uses 2 cups of red for every 3 cups of white. [How much red goes with 6 cups of white]?",
    "work": "6 cups of white is 2 times as much, so red is 2 times 2, which is 4 cups.",
    "difference": "Red and white are swapped. In the second question, the 6 cups are white."
   },
   {
    "a": "18",
    "here": "2 cups",
    "elsewhere": "A pink paint uses [1 cup] of red for every 3 cups of white. How much white goes with 6 cups of red?",
    "work": "6 times as much red needs 6 times 3, which is 18 cups.",
    "difference": "In the second question, every single cup of red needs 3 white. In the first, 2 cups of red share those 3."
   }
  ]
 },
 {
  "id": 9,
  "topic": "ratios",
  "skill": "Part of the whole",
  "q": "The ratio of boys to girls is 2 to 3. What fraction [of the class] is boys?",
  "correct": "2/5",
  "trap": "2/3",
  "work": "2 parts boys and 3 parts girls make 5 parts, so boys are 2/5.",
  "elsewhere": "The ratio of boys to girls is 2 to 3. The number of boys is what fraction [of the number of girls]?",
  "elsewhereWork": "2 boys for every 3 girls is 2/3.",
  "difference": "One compares the boys with the girls. The other compares them with everybody.",
  "next": {
   "q": "A shelter has only cats and dogs, 3 cats for every 4 dogs. What fraction of the animals are cats?",
   "correct": "3/7",
   "trap": "3/4",
   "others": [
    "4/7",
    "1/3"
   ],
   "work": "3 parts cats and 4 parts dogs make 7 parts, so cats are 3/7.",
   "slip": "3/4 compares the cats with the dogs. The question compares them with all the animals."
  },
  "hint": "Count the parts in the whole class, the boys and the girls together.",
  "more": [
   {
    "a": "3/5",
    "here": "boys?",
    "elsewhere": "The ratio of boys to girls is 2 to 3. What fraction of the class is [girls?]",
    "work": "3 parts out of 5 are girls.",
    "difference": "The second question counts the girls. The first question counts the boys."
   },
   {
    "a": "1/2",
    "here": "2 to 3",
    "elsewhere": "The ratio of boys to girls is [1 to 1]. What fraction of the class is boys?",
    "work": "1 part out of 2 is boys.",
    "difference": "Two groups are half each only when they are the same size."
   }
  ]
 },
 {
  "id": 10,
  "topic": "ratios",
  "skill": "Average speed",
  "q": "You drive [to a town at 60 mph and back the same way at 40 mph]. What is your average speed?",
  "correct": "48 mph",
  "trap": "50 mph",
  "work": "Say the town is 120 miles away: 2 hours there, 3 hours back. That is 240 miles in 5 hours, 48 mph.",
  "elsewhere": "You drive [for one hour at 60 mph and one hour at 40 mph]. What is your average speed?",
  "elsewhereWork": "60 + 40 = 100 miles in 2 hours, 50 mph.",
  "difference": "Every hour counts once. On the same road you spend 2 hours going fast and 3 hours going slowly, so the slow speed counts more.",
  "next": {
   "q": "You drive to a farm at 30 mph and back the same way at 20 mph. What is your average speed?",
   "correct": "24 mph",
   "trap": "25 mph",
   "others": [
    "10 mph",
    "50 mph"
   ],
   "work": "Say the farm is 60 miles away: 2 hours there, 3 hours back. That is 120 miles in 5 hours, 24 mph.",
   "slip": "25 mph counts both speeds the same. You spend longer going slowly, so the slow speed counts more."
  },
  "hint": "Average speed is all the miles divided by all the hours. Pick a distance, like 120 miles, and find the hours each way.",
  "more": [
   {
    "a": "20 mph",
    "here": "What is your average speed",
    "elsewhere": "You drive to a town at 60 mph and back the same way at 40 mph. [How much faster was the way there]?",
    "work": "60 - 40 = 20 mph.",
    "difference": "The second question asks for the gap between the speeds. The first question asks for one steady speed that takes the same time."
   },
   {
    "a": "100 mph",
    "here": "You drive to a town at 60 mph and back the same way at 40 mph. What is your average speed",
    "elsewhere": "[Two cars leave a town in opposite directions at 60 mph and 40 mph. How fast do they move apart]?",
    "work": "Every hour adds 60 + 40 = 100 miles between them.",
    "difference": "Two cars moving at once add up. One car cannot average more than its fastest speed."
   }
  ],
  "bars": {
   "q": [
    [
     2,
     "60 mph"
    ],
    [
     3,
     "40 mph"
    ]
   ],
   "elsewhere": [
    [
     1,
     "60 mph"
    ],
    [
     1,
     "40 mph"
    ]
   ],
   "next": [
    [
     2,
     "30 mph"
    ],
    [
     3,
     "20 mph"
    ]
   ]
  }
 },
 {
  "id": 14,
  "topic": "ratios",
  "skill": "More workers, less time",
  "q": "3 workers finish a job in 6 hours. [How many hours] do 6 workers take at the same pace?",
  "correct": "3",
  "trap": "12",
  "work": "Twice the workers need half the time, which is 3 hours.",
  "elsewhere": "3 workers paint 6 rooms in a day. [How many rooms] do 6 workers paint in a day at the same pace?",
  "elsewhereWork": "Twice the workers paint twice the rooms, which is 12.",
  "difference": "More workers get more done, but they need less time for the same job.",
  "next": {
   "q": "4 pumps empty a pool in 10 hours. How many hours do 8 pumps take at the same rate?",
   "correct": "5",
   "trap": "20",
   "others": [
    "10",
    "14"
   ],
   "work": "Twice the pumps need half the time, which is 5 hours.",
   "slip": "20 is twice the time. More pumps need less time, not more."
  },
  "hint": "It is the same job, but twice as many people share it.",
  "more": [
   {
    "a": "6",
    "here": "finish a job",
    "elsewhere": "3 workers [finish one job] in 6 hours. How many hours do 6 workers take [for two such jobs] at the same pace?",
    "work": "Twice the workers do twice the work in the same 6 hours.",
    "difference": "In the second question, the work doubles too. In the first it is still one job."
   },
   {
    "a": "18",
    "here": "do 6 workers",
    "elsewhere": "3 workers finish a job in 6 hours. How many hours [does 1 worker] take at the same pace?",
    "work": "One worker does what three did, so 3 times 6 is 18 hours.",
    "difference": "Fewer workers need more time. The first question has more workers."
   }
  ]
 },
 {
  "id": 15,
  "topic": "ratios",
  "skill": "Area when sides grow",
  "q": "A rectangle has an area of 5 square cm. You double [its length and its width]. What is the new area?",
  "correct": "20",
  "trap": "10",
  "work": "Doubling the length makes 10. Doubling the width as well makes 20.",
  "elsewhere": "A rectangle has an area of 5 square cm. You double [only its length]. What is the new area?",
  "elsewhereWork": "Two copies side by side: 5 + 5 = 10.",
  "difference": "Doubling one side doubles the area. Doubling both sides doubles it twice.",
  "next": {
   "q": "A rectangle has an area of 2 square cm. You triple its length and its width. What is the new area?",
   "correct": "18",
   "trap": "6",
   "others": [
    "8",
    "12"
   ],
   "work": "Tripling the length makes 6. Tripling the width as well makes 18.",
   "slip": "6 triples only the length. The width grows too, so the area triples again."
  },
  "hint": "Draw a rectangle. Then draw it again, twice as long and twice as wide, and see how many of the first fit inside.",
  "more": [
   {
    "a": "15",
    "here": "double its length and its width",
    "elsewhere": "A rectangle has an area of 5 square cm. You [triple only its length]. What is the new area?",
    "work": "Three copies in a row: 5 + 5 + 5 = 15.",
    "difference": "Three copies fit in the second question. When both sides double, four copies fit."
   },
   {
    "a": "5",
    "here": "its length and its width",
    "elsewhere": "A rectangle has an area of 5 square cm. You double [its length and halve its width]. What is the new area?",
    "work": "Twice as long and half as wide: 5 x 2 / 2 = 5.",
    "difference": "In the second question, one side shrinks and cancels the other. In the first both sides grow."
   }
  ]
 },
 {
  "id": 17,
  "topic": "ratios",
  "skill": "Averages of unequal groups",
  "q": "[10 students average 80 and 30 students average 60.] What is the average of all of them?",
  "correct": "65",
  "trap": "70",
  "work": "10 x 80 + 30 x 60 = 2600 points, shared by 40 students, is 65.",
  "elsewhere": "[20 students average 80 and 20 students average 60.] What is the average of all of them?",
  "elsewhereWork": "20 x 80 + 20 x 60 = 2800 points, shared by 40 students, is 70.",
  "difference": "Equal groups pull equally. A group of 30 pulls three times as hard as a group of 10.",
  "next": {
   "q": "5 players average 90 points and 15 players average 70. What is the average of all of them?",
   "correct": "75",
   "trap": "80",
   "others": [
    "70",
    "85"
   ],
   "work": "5 x 90 + 15 x 70 = 1500 points, shared by 20 players, is 75.",
   "slip": "80 is right for equal groups. A group of 15 pulls three times as hard as a group of 5."
  },
  "hint": "The average of everyone is all the points divided by all the students.",
  "more": [
   {
    "a": "60",
    "here": "all of them",
    "elsewhere": "10 students average 80 and 30 students average 60. What is the average of [the group of 30]?",
    "work": "The question already says it: 60.",
    "difference": "The second question asks about the big group only. The first question has 10 stronger students to count as well."
   },
   {
    "a": "75",
    "here": "10 students average 80 and 30 students average 60",
    "elsewhere": "[30 students average 80 and 10 students average 60.] What is the average of all of them?",
    "work": "30 x 80 + 10 x 60 = 3000 points, shared by 40 students, is 75.",
    "difference": "The big group pulls the average its way. In the second question, the big group is the one with 80."
   }
  ]
 }
];
