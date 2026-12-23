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
    .replace(/ - /g, " \u2212 ").replace(/ x /g, " \u00d7 ").replace(/ \/ /g, " \u00f7 ")
    .replace(/\[/g, "<mark>").replace(/\]/g, "</mark>");
  const value = s => {
    const m = s.match(/^\$?([\d.]+)(?:\/(\d+))?/);
    return m ? m[1] / (m[2] || 1) : Infinity;
  };
  const options = part => [part.correct, part.trap, ...part.others].sort((a, b) => value(a) - value(b));

  // ---- drawing
  function show(html, where = "") {
    main.innerHTML = html;
    progress.textContent = where;
    window.scrollTo(0, 0);
    const heading = main.querySelector("[tabindex='-1']");
    if (heading) heading.focus({ preventScroll: true });
  }
  const on = (selector, act) => main.querySelectorAll(selector).forEach(b => b.addEventListener("click", () => act(b)));
  const where = () => `${run.at + 1} of ${run.list.length}`;

  const card = (kind, title, text, answer, note, why) => `
    <section class="card ${kind}"><h3>${title}</h3><div class="text">${rich(text)}</div>
      <div class="answer"><span class="token">${rich(answer)}</span><span>${note}</span></div>
      ${why ? `<p class="why" hidden>${rich(why)}</p>` : ""}</section>`;

  const pairHtml = (p, note) => `<div class="pair">
    ${card("", note.asked || "The question you were asked", p.q, p.correct, "is right here", p.work)}
    ${card("yours", note.title, p.elsewhere, p.trap, note.text, p.elsewhereWork)}</div>`;

  function home() {
    run = null;
    const p = byId(15);
    show(`<h1 tabindex="-1">Your wrong answer is right. Somewhere else.</h1>
      <p>Miss a question here and you see the question your answer <em>is</em> right for. Then you find what changed between the two.</p>
      <div class="actions"><button class="primary" id="five">Try five questions</button></div>
      <div class="topics"><h3>For example, someone answers 10</h3><div class="shown">${pairHtml(p, { asked: "The question they were asked", title: "The question they answered", text: "is right here" })}</div></div>
      <div class="topics"><h3>Or pick a topic</h3><div class="actions" style="margin-top:0">
        ${Object.entries(TOPICS).map(([k, name]) => `<button class="secondary" data-topic="${k}">${name}</button>`).join("")}</div></div>`);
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
    show(`<div class="ask"><div class="question" tabindex="-1">${rich(plain(p.q))}</div>
      <div class="options" role="group" aria-label="Answers">${options(p).map(o => `<button class="option" aria-pressed="false" data-o="${o}">${rich(o)}</button>`).join("")}</div>
      <div class="sure" hidden><h3>How sure are you?</h3><div class="actions">
        ${SURE.map((s, i) => `<button class="secondary" data-sure="${i}">${s}</button>`).join("")}</div></div></div>`, where());
    on(".option", b => {
      picked = b.dataset.o;
      main.querySelectorAll(".option").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      main.querySelector(".sure").hidden = false;
    });
    on("[data-sure]", b => {
      const from = main.querySelector('.option[aria-pressed="true"]').getBoundingClientRect();
      const entry = { id: p.id, picked, sure: +b.dataset.sure, first: picked === p.correct, second: null };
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

  // picked: the student's wrong answer, or null when they were right and only want to see the slip
  function compare(p, picked, from) {
    const own = picked === p.trap;
    const title = own ? `${rich(p.trap)} is a right answer. To a different question.`
      : picked ? `${rich(picked)} is not right here. The answer is ${rich(p.correct)}.` : `${rich(p.trap)} is right for this question.`;
    const lead = own || !picked ? "" : `<p>There is no matching question for ${rich(picked)} yet. This one shows a different slip on the same question, ${rich(p.trap)}.</p>`;
    show(`<h2 tabindex="-1">${title}</h2>${lead}<div id="both">${pairHtml(p, { title: own ? "The question you answered" : `The question ${rich(p.trap)} is right for`, text: own ? "your answer" : "is right here" })}</div>
      <div id="told" hidden><p class="difference">${rich(p.difference)}</p></div>
      <div class="actions"><button class="primary" id="step">What changed?</button></div>`, where());
    if (own && from) fly(from);
    const step = main.querySelector("#step");
    step.addEventListener("click", () => {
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
    show(`<div class="ask"><h3 class="soft">Same idea, new numbers</h3><div class="question" tabindex="-1">${rich(n.q)}</div>
      <div class="options" role="group" aria-label="Answers">${options(n).map(o => `<button class="option" data-o="${o}">${rich(o)}</button>`).join("")}</div></div>`, where());
    on(".option", b => {
      const ok = b.dataset.o === n.correct, same = b.dataset.o === n.trap;
      run.log[run.log.length - 1].second = ok;
      show(`<div class="ask"><h2 tabindex="-1">${ok ? `${rich(n.correct)} is right. You caught the difference.` : `The answer is ${rich(n.correct)}.`}</h2>
        ${same ? `<p>${rich(b.dataset.o)} is the same slip as before. ${rich(p.difference)}</p>` : ""}<p>${rich(n.work)}</p>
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
    const log = run.log, first = log.filter(e => e.first).length, fixed = log.filter(e => e.second).length;
    const rank = e => (e.first ? 2 : e.second ? 1 : 0) * 3 - (e.first ? 0 : e.sure);
    const rows = [...log].sort((a, b) => rank(a) - rank(b));
    const missed = rows.filter(e => !e.first && !e.second).map(e => e.id);
    const state = e => e.first ? "Right first time" : e.second ? "Missed, then got the new one" : "Missed twice";
    show(`<div class="ask"><h2 tabindex="-1">${first} of ${log.length} right first time${fixed ? `, and ${fixed} more once you saw the difference` : ""}.</h2>
      ${missed.length ? `<p>Start with ${byId(missed[0]).skill.toLowerCase()}. It slipped both times.</p>` : ""}
      <ul class="results">${rows.map(e => `<li><strong>${byId(e.id).skill}</strong><span>${state(e)}</span>
        ${!e.first && e.sure === 2 ? '<span class="certain">You were certain about this one, so it is worth remembering.</span>' : ""}</li>`).join("")}</ul>
      <div class="actions">${missed.length ? '<button class="primary" id="redo">Go over the missed ones</button>' : ""}
        <button class="${missed.length ? "secondary" : "primary"}" id="more">Pick a topic</button></div></div>`);
    on("#redo", () => start(missed));
    on("#more", home);
  }

  document.getElementById("home").addEventListener("click", home);
  home();
})();
