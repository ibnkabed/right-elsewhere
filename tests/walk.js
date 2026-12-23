// Walks every pair through every first answer and every follow-up answer. Paste it in the console of the open page.
// Returns the number of paths and any fault: a missing step, leftover markup, or content wider than the window.
(() => {
  const faults = [], q = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  let paths = 0;
  const look = where => {
    const text = q("main").innerText;
    if (/undefined|NaN|\[|\]|null/.test(text)) faults.push(where + ": odd text");
    if (document.documentElement.scrollWidth > window.innerWidth) faults.push(where + ": wider than the window");
  };
  const press = (s, where) => { const b = q(s); if (!b || b.hidden) { faults.push(`${where}: no ${s}`); throw 0; } b.click(); look(where); };
  const pick = (o, where) => { const b = all(".option").find(x => x.dataset.o === o); if (!b) { faults.push(`${where}: no option ${o}`); throw 0; } b.click(); look(where); };
  for (const topic of ["percents", "fractions", "ratios"]) {
    const list = window.PAIRS.filter(p => p.topic === topic);
    for (let turn = 0; turn < 4; turn++) for (let second = 0; second < 4; second++) {
      try {
        press("#home", "home"); press(`[data-topic=${topic}]`, topic);
        for (const p of list) {
          const firsts = [p.correct, p.trap, ...p.more.map(m => m.a)], nexts = [p.next.correct, p.next.trap, ...p.next.others];
          const a = firsts[turn % firsts.length], at = `${p.id} ${a}`;
          if (turn === second) press("#hint", at);
          pick(a, at); press(`[data-sure="${turn % 3}"]`, at); paths++;
          if (a === p.correct) { if (second % 2) { press("#trap", at); press("#step", at); press("#step", at); } else press("#go", at); }
          else { press("#step", at); if (q("#told").hidden) faults.push(at + ": no explanation"); press("#step", at); pick(nexts[second % nexts.length], at);
            if (a !== p.trap && /same slip as before/.test(q("main").innerText)) faults.push(at + ": calls a different slip the same one");
            if (nexts[second % nexts.length] === p.next.trap && a === p.trap && !/same slip as before/.test(q("main").innerText)) faults.push(at + ": does not name the repeated slip");
            press("#go", at); }
        }
        if (all(".results li").length !== list.length) faults.push(topic + ": summary is incomplete");
      } catch (e) { if (e) faults.push(String(e)); }
    }
  }
  q("#home").click();
  return { paths, faults: [...new Set(faults)] };
})();
