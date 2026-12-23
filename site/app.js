"use strict";
// One loop: question, how sure, the question your answer is right for, what changed, a new question.
(() => {
  const PAIRS = window.PAIRS;
  const main = document.getElementById("main");
  const progress = document.getElementById("progress");
  const byId = id => PAIRS.find(p => p.id === id);
  const FIVE = [2, 5, 10, 1, 9];
  const TOPICS = { percents: "Percents", fractions: "Fractions and decimals", ratios: "Ratios, rates and area" };
  const SURE = ["Guessing", "Fairly sure", "Certain"];
  let run = null;

  // ---- text
  const plain = s => s.replace(/[[\]]/g, "");
  const rich = s => s
    .replace(/(\d+)\/(\d+)/g, '<span class="frac" role="img" aria-label="$1 over $2"><span>$1</span><span>$2</span></span>')
    .replace(/ - /g, " \u2212 ").replace(/\[-\]/g, "[\u2212]").replace(/ x /g, " \u00d7 ").replace(/ \/ /g, " \u00f7 ")
    .replace(/\[/g, "<mark>").replace(/\]/g, "</mark>");
  const value = s => {
    const m = s.match(/^\$?([\d.]+)(?:\/(\d+))?/);
    return m ? m[1] / (m[2] || 1) : Infinity;
  };
  const options = part => [part.correct, part.trap, ...(part.others || part.more.map(m => m.a))].sort((a, b) => value(a) - value(b));

  // ---- drawing
  function show(html, where = "") {
    main.innerHTML = html;
    progress.textContent = where;
    window.scrollTo(0, 0);
    const heading = main.querySelector("[tabindex='-1']");
    if (heading) heading.focus({ preventScroll: true });
  }
  // The second click of a double click is ignored, so it cannot skip a step.
  const on = (selector, act) => main.querySelectorAll(selector).forEach(b => b.addEventListener("click", e => { if (e.detail < 2) act(b); }));
  const where = () => `${run.at + 1} of ${run.list.length}`;

  // How long each part of a trip takes, drawn to scale.
  const bars = parts => parts ? `<div class="bars">${parts.map(([hours, speed]) =>
    `<span style="flex:${hours}">${hours} ${hours === 1 ? "hour" : "hours"}<br>${speed}</span>`).join("")}</div>` : "";

  const card = (kind, title, text, answer, note, why, drawing) => `
    <section class="card ${kind}"><h3>${title}</h3><div class="text">${rich(text)}</div>
      <div class="answer"><span class="token">${rich(answer)}</span><span>${note}</span></div>
      <div class="why" hidden>${bars(drawing)}<p>${rich(why)}</p></div></section>`;

  const pairHtml = (p, c, note) => `<div class="pair">
    ${card("", note.asked || "The question you were asked", c.q, p.correct, "is right here", p.work, c.bars && c.bars.q)}
    ${card("yours", note.title, c.elsewhere, c.answer, note.text, c.why, c.bars && c.bars.elsewhere)}</div>`;

  function home() {
    run = null;
    const p = byId(15);
    show(`<h1 tabindex="-1">Your wrong answer is right. Somewhere else.</h1>
      <p>Miss a question here and you see the question your answer <em>is</em> right for. Then you find what changed between the two.</p>
      <div class="actions"><button class="primary" id="five">Try five questions</button></div>
      <div class="topics"><h2 class="small">For example, someone answers 10</h2><div class="shown">${pairHtml(p, counterpart(p, p.trap), { asked: "The question they were asked", title: "The question they answered", text: "is right here" })}</div></div>
      <div class="topics"><h2 class="small">Or pick a topic</h2><div class="actions" style="margin-top:0">
        ${Object.entries(TOPICS).map(([k, name]) => `<button class="secondary" data-topic="${k}">${name}</button>`).join("")}</div></div>
      <p class="foot">No account. Your answers never leave this page.</p>`);
    on("#five", () => start(FIVE));
    on("[data-topic]", b => start(PAIRS.filter(x => x.topic === b.dataset.topic).map(x => x.id)));
  }

  function start(ids) {
    run = { list: ids, at: 0, log: [] };
    ask();
  }

  function ask() {
    const p = byId(run.list[run.at]);
    let picked = null;
    show(`<div class="ask"><h2 class="question" tabindex="-1">${rich(plain(p.q))}</h2>
      <div class="options" role="group" aria-label="Answers">${options(p).map(o => `<button class="option" aria-pressed="false" data-o="${o}">${rich(o)}</button>`).join("")}</div>
      <p class="hint"><button class="link" id="hint">I don't understand the question</button></p>
      <div class="sure" hidden><h3>How sure are you?</h3><div class="actions">
        ${SURE.map((s, i) => `<button class="secondary" data-sure="${i}">${s}</button>`).join("")}</div></div></div>`, where());
    on(".option", b => {
      picked = b.dataset.o;
      main.querySelectorAll(".option").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      const sure = main.querySelector(".sure");
      if (sure.hidden) { sure.hidden = false; sure.scrollIntoView({ block: "nearest" }); }
    });
    let hinted = false;
    on("#hint", b => { hinted = true; b.parentElement.innerHTML = `<strong>Think of it this way.</strong> ${rich(p.hint)}`; });
    on("[data-sure]", b => {
      const from = main.querySelector('.option[aria-pressed="true"]').getBoundingClientRect();
      const entry = { id: p.id, picked, sure: +b.dataset.sure, first: picked === p.correct, second: null, hinted };
      run.log.push(entry);
      entry.first ? right(p, entry) : compare(p, picked, from);
    });
  }

  function right(p, entry) {
    show(`<div class="ask"><h2 tabindex="-1">${rich(p.correct)} is right.</h2>
      ${entry.sure === 0 ? "<p>You were guessing, so here is why it works.</p>" : ""}<p>${rich(p.work)}</p>
      <div class="actions"><button class="primary" id="go">${last() ? "See how you did" : "Next question"}</button>
      <button class="secondary" id="trap">Which question is ${rich(p.trap)} right for?</button></div></div>`, where());
    on("#go", forward);
    on("#trap", () => compare(p, null));
  }

  // The question an option is right for. Every wrong option has one.
  const counterpart = (p, option) => {
    const m = p.more.find(x => x.a === option);
    return m ? { q: plain(p.q).replace(m.here, s => `[${s}]`), answer: m.a, elsewhere: m.elsewhere, why: m.work, difference: m.difference }
      : { q: p.q, answer: p.trap, elsewhere: p.elsewhere, why: p.elsewhereWork, difference: p.difference, bars: p.bars };
  };

  // picked: the student's wrong answer, or null when they were right and only want to see the slip
  function compare(p, picked, from) {
    const c = counterpart(p, picked);
    show(`<h2 tabindex="-1">${picked ? `${rich(c.answer)} is a right answer. To a different question.` : `${rich(c.answer)} is right for this question.`}</h2>
      <div id="both">${pairHtml(p, c, { title: picked ? "The question you answered" : `The question ${rich(c.answer)} is right for`, text: picked ? "your answer" : "is right here" })}</div>
      <div id="told" hidden><p class="difference">${rich(c.difference)}</p></div>
      <div class="actions"><button class="primary" id="step">What changed?</button></div>`, where());
    if (picked && from) fly(from);
    const step = main.querySelector("#step");
    step.addEventListener("click", e => {
      if (e.detail > 1) return;
      if (main.querySelector("#told").hidden) {
        main.querySelector("#both").classList.add("shown");
        main.querySelector("#told").hidden = false;
        main.querySelectorAll(".why").forEach(w => { w.hidden = false; });
        step.textContent = picked ? "Try a new one" : last() ? "See how you did" : "Next question";
        return;
      }
      picked ? again(p) : forward();
    });
  }

  // The answer the student chose moves into the question it belongs to.
  function fly(from) {
    const token = main.querySelector(".yours .token");
    if (!token.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = token.getBoundingClientRect();
    token.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: "none" }],
      { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" });
  }

  function again(p) {
    const n = p.next;
    show(`<div class="ask"><p class="soft small">Same idea, new numbers</p><h2 class="question" tabindex="-1">${rich(n.q)}</h2>
      <div class="options" role="group" aria-label="Answers">${options(n).map(o => `<button class="option" data-o="${o}">${rich(o)}</button>`).join("")}</div></div>`, where());
    on(".option", b => {
      const ok = b.dataset.o === n.correct, same = b.dataset.o === n.trap;
      run.log[run.log.length - 1].second = ok;
      show(`<div class="ask"><h2 tabindex="-1">${ok ? `${rich(n.correct)} is right. You caught the difference.` : `The answer is ${rich(n.correct)}.`}</h2>
        ${same ? `<p>${run.log[run.log.length - 1].picked === p.trap ? "This is the same slip as before. " : ""}${rich(n.slip)}</p>` : ""}${bars(p.bars && p.bars.next)}<p>${rich(n.work)}</p>
        <div class="actions"><button class="primary" id="go">${last() ? "See how you did" : "Next question"}</button></div></div>`, where());
      on("#go", forward);
    });
  }

  const last = () => run.at === run.list.length - 1;
  function forward() {
    if (last()) return summary();
    run.at++;
    ask();
  }

  function summary() {
    const log = run.log, first = log.filter(e => e.first && !e.hinted).length, fixed = log.filter(e => e.second).length;
    const rank = e => (e.first ? 2 : e.second ? 1 : 0) * 3 - (e.first ? 0 : e.sure);
    const rows = [...log].sort((a, b) => rank(a) - rank(b));
    const missed = rows.filter(e => !e.first && !e.second).map(e => e.id);
    const state = e => e.first ? (e.hinted ? "Right, with a hint" : "Right first time") : e.second ? "Missed, then got the new one" : "Missed twice";
    show(`<div class="ask"><h2 tabindex="-1">${first} of ${log.length} right first time${fixed ? `, and ${fixed} more once you saw the difference` : ""}.</h2>
      ${missed.length ? `<p>Start with ${byId(missed[0]).skill.toLowerCase()}. It slipped both times.</p>` : ""}
      <ul class="results">${rows.map(e => `<li><strong>${byId(e.id).skill}</strong><span>${state(e)}</span>
        ${!e.first && e.sure === 2 ? '<span class="certain">You were certain about this one, so it is worth remembering.</span>' : ""}</li>`).join("")}</ul>
      <div class="actions">${missed.length ? '<button class="primary" id="redo">Go over the missed ones</button>' : ""}
        <button class="${missed.length ? "secondary" : "primary"}" id="more">Pick a topic</button></div></div>`);
    on("#redo", () => start(missed));
    on("#more", home);
  }

  // ---- light and dark
  const root = document.documentElement, themeButton = document.getElementById("theme");
  function theme(name) {
    root.dataset.theme = name;
    const other = name === "dark" ? "Light mode" : "Dark mode";
    document.getElementById("themeName").textContent = other;
    themeButton.setAttribute("aria-label", other);
    themeButton.title = other;
  }
  theme(root.dataset.theme);
  themeButton.addEventListener("click", () => {
    theme(root.dataset.theme === "dark" ? "light" : "dark");
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch {}
    if (!saved) theme(e.matches ? "dark" : "light");
  });

  document.getElementById("home").addEventListener("click", home);
  home();
})();
