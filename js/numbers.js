/* Numbers, dates and time for Mag-istorya Kita (#/numbers). Engine ported from Hablemos js/numbers.js.
   Data: window.AKL_NUMBERS (js/data/numbers.js) = { groups: [{ id, title, note, rows: [[label, aklanon, tricky?]] }],
   clinical: [[aklanon, english, question, answer, [wrong, wrong, wrong]]] }.
   Tabs (?tab=): learn (default): one group as a table with sound buttons; quiz: Read (label -> Aklanon), Reverse
   (Aklanon -> label) or Listen (Aklanon played -> label), tricky rows asked twice as often; clinic: an Aklanon sentence
   with a number, shown as text, answer the English question; the English translation shows after answering.
   Sound: there is no Aklanon voice. Every sound button uses App.speak / App.sayBtn, i.e. the app's usual fallback
   (a Filipino device voice if installed); the same warning as "Hear the word" (js/vocab.js) is shown beside it.
   Best scores: App.state.done.numbers['<groupId>:read|reverse|listen'] (group 'mixed' = every group) and
   App.state.done.numbers.clinic, as best %. Settings: App.state.settings.numGroup (group shown in Learn). */
(function () {
  const { esc, shuffle, pick, icons } = App;
  const V = (App.views = App.views || {});
  const S = () => App.state;
  const NAME = LANG.name;
  const crumb = (items) => '<div class="breadcrumb">' + items.map(([t, h]) => (h ? '<a href="' + h + '">' + esc(t) + '</a>' : esc(t))).join(' / ') + '</div>';
  const D = () => window.AKL_NUMBERS || { groups: [], clinical: [] };
  const groups = () => (D().groups || []).filter((g) => g && (g.rows || []).length);
  const TABS = [['learn', 'Learn'], ['quiz', 'Quiz'], ['clinic', 'In the clinic']];
  const RATES = { slow: 0.7, natural: 0.9, fast: 1.05 };
  // Same warning as the "Hear the word" game (js/vocab.js).
  const VOICE_WARN = 'There is no ' + NAME + ' voice on any device, so sound buttons read the text with a Filipino voice if your device has one: a rough guide to the sound only.';
  const same = (a, b) => String(a).toLowerCase().replace(/[.,;:!?\s]+/g, ' ').trim() === String(b).toLowerCase().replace(/[.,;:!?\s]+/g, ' ').trim();
  // Group notes may italicise Aklanon with <i>…</i> (and <b>); every other tag stays escaped.
  const noteHTML = (s) => esc(s).replace(/&lt;(\/?)(i|b)&gt;/g, '<$1$2>');
  const done = () => { const d = S().done; if (!d.numbers || typeof d.numbers !== 'object') d.numbers = {}; return d.numbers; };
  const groupSelect = (id, cur, withMixed) => '<label class="small num-grp">Group <select class="input" id="' + id + '">' +
    (withMixed ? '<option value="mixed"' + (cur === 'mixed' ? ' selected' : '') + '>Mixed: all groups</option>' : '') +
    groups().map((g) => '<option value="' + esc(g.id) + '"' + (g.id === cur ? ' selected' : '') + '>' + esc(g.title) + '</option>').join('') + '</select></label>';
  const curGroup = () => {
    const gs = groups(), id = S().settings.numGroup;
    return gs.find((g) => g.id === id) || gs[0];
  };

  V.numbers = (el, p, q) => {
    q = q || {};
    const tab = TABS.some(([k]) => k === q.tab) ? q.tab : 'learn';
    el.innerHTML = crumb([['Practice', '#/practice'], ['Numbers, dates and time']]) + '<h1>Numbers, dates and time</h1>' +
      '<p class="muted">Ages, doses, dates, clock times and how long a problem has lasted come up in every interview. Learn a group, then quiz it by reading, in reverse and by ear.</p>' +
      '<div class="seg cz-tabs num-tabs" role="group" aria-label="View">' + TABS.map(([k, t]) => '<a role="button" href="#/numbers' + (k === 'learn' ? '' : '?tab=' + k) + '" class="' + (tab === k ? 'on' : '') + '"' + (tab === k ? ' aria-current="page"' : '') + '>' + t + '</a>').join('') + '</div>' +
      '<div id="numbody"></div>' +
      '<p class="small muted" style="margin-top:14px">' + esc(LANG.draftShort || ('Draft: the ' + NAME + ' has not been checked by a native speaker.')) + '</p>';
    const box = el.querySelector('#numbody');
    if (!groups().length && tab !== 'clinic') { box.innerHTML = '<div class="notice">The number groups are not in the app yet.</div>'; return; }
    (tab === 'quiz' ? quiz : tab === 'clinic' ? clinic : learn)(box);
  };

  /* ---------- Learn ---------- */
  function learn(box) {
    const g = curGroup();
    let playing = false;
    box.innerHTML = '<div class="row num-bar">' + groupSelect('numgrp', g.id) +
      '<button class="btn sm primary" id="numplay">' + icons.sound + ' Play all</button></div>' +
      '<p class="small muted num-warn">' + esc(VOICE_WARN) + '</p>' +
      (g.note ? '<div class="notice info num-note">' + noteHTML(g.note) + '</div>' : '') +
      '<div class="tablewrap"><table class="num-table"><thead><tr><th scope="col">You see</th><th scope="col">You say</th><th scope="col"><span class="sr-only">Listen</span></th></tr></thead><tbody>' +
      g.rows.map((r, i) => '<tr data-i="' + i + '"' + (r[2] ? ' class="num-irr"' : '') + '><td class="num-label">' + esc(r[0]) +
        (r[2] ? ' <span class="pill warn num-pill">tricky</span>' : '') + '</td><td class="tl num-read">' + esc(r[1]) + '</td><td class="num-say">' + App.sayBtn(r[1], r[1]) + '</td></tr>').join('') +
      '</tbody></table></div>' +
      (g.rows.some((r) => r[2]) ? '<p class="small muted" style="margin-top:8px">Rows marked <span class="pill warn num-pill">tricky</span> are the ones most easily mixed up: spelling, a special sound, or a form that changes.</p>' : '');
    const btn = box.querySelector('#numplay');
    const mark = (i) => box.querySelectorAll('.num-table tr[data-i]').forEach((tr) => tr.classList.toggle('num-playing', +tr.dataset.i === i));
    const stop = () => { playing = false; App.stopSpeech(); mark(-1); btn.innerHTML = icons.sound + ' Play all'; };
    btn.onclick = async () => {
      if (playing) return stop();
      playing = true; btn.textContent = 'Stop';
      App.stopSpeech();
      const tok = App._seq;
      for (let i = 0; i < g.rows.length; i++) {
        if (!playing || App._seq !== tok || !box.isConnected) break;
        mark(i);
        const tr = box.querySelector('tr[data-i="' + i + '"]'); if (tr && tr.scrollIntoView) tr.scrollIntoView({ block: 'nearest' });
        await App.speakAsync(g.rows[i][1]);
        if (App._seq !== tok) break;
        await new Promise((r) => setTimeout(r, 300));
      }
      if (box.isConnected && btn.isConnected) { playing = false; mark(-1); btn.innerHTML = icons.sound + ' Play all'; }
    };
    box.querySelector('#numgrp').onchange = (e) => { if (playing) stop(); S().settings.numGroup = e.target.value; App.save(); learn(box); };
  }

  /* ---------- Quiz ---------- */
  // Ten rows from the pool, tricky rows weighted twice; repeats only when the pool is smaller than ten.
  const drawRows = (rows, n) => {
    const weighted = shuffle(rows.flatMap((r) => (r.row[2] ? [r, r] : [r])));
    const out = [];
    weighted.forEach((r) => { if (out.length < n && !out.includes(r)) out.push(r); });
    let guard = 0;
    while (out.length < n && rows.length > 1 && guard++ < 200) {
      const r = weighted[Math.floor(Math.random() * weighted.length)];
      if (r !== out[out.length - 1]) out.push(r);
    }
    return out;
  };
  // Three wrong values (k = 0 label, 1 Aklanon) from the same group, then from the rest if the group is small.
  const wrongs = (item, all, k) => {
    const val = (r) => r.row[k], seen = [val(item)], out = [];
    const take = (list) => shuffle(list).forEach((r) => { if (out.length < 3 && !seen.some((v) => same(v, val(r)))) { seen.push(val(r)); out.push(val(r)); } });
    take(all.filter((r) => r.g === item.g));
    if (out.length < 3) take(all.filter((r) => r.g !== item.g));
    return out;
  };
  const allRows = () => groups().flatMap((g) => g.rows.map((row) => ({ g: g.id, row })));
  const MODE_QS = {
    read: (it, all) => ({ q: it.row[0], opts: [it.row[1]].concat(wrongs(it, all, 1)), a: 0, tlo: true, exp: it.row[0] + ' = ' + it.row[1] }),
    reverse: (it, all) => ({ q: it.row[1], tlq: true, say: it.row[1], opts: [it.row[0]].concat(wrongs(it, all, 0)), a: 0, exp: it.row[1] + ' = ' + it.row[0] }),
    listen: (it, all) => ({ q: it.row[1], say: it.row[1], hideQ: 'Listen (Filipino fallback voice), then choose what it means.', opts: [it.row[0]].concat(wrongs(it, all, 0)), a: 0, exp: it.row[1] + ' = ' + it.row[0] })
  };
  const numQs = (mode, n, gid) => {
    const all = allRows(), pool = !gid || gid === 'mixed' ? all : all.filter((r) => r.g === gid);
    if (pool.length < 2 || all.length < 4) return [];
    return drawRows(pool, n).map((it) => MODE_QS[mode](it, all));
  };
  App.numbersQs = (n) => numQs('read', n, 'mixed'); // for the daily mix

  function quiz(box) {
    const st = S().numQuiz || (S().numQuiz = {});
    let gid = st.group === 'mixed' || groups().some((g) => g.id === st.group) ? st.group : (curGroup() || {}).id;
    const hasVoice = !!window.speechSynthesis;
    let mode = ['read', 'reverse', 'listen'].includes(st.mode) ? st.mode : 'read';
    if (mode === 'listen' && !hasVoice) mode = 'read';
    const modes = [['read', 'Read'], ['reverse', 'Reverse']].concat(hasVoice ? [['listen', 'Listen (Filipino voice)']] : []);
    const INTRO = { read: 'See the number, date or time; choose how it is said in ' + NAME + '.', reverse: 'See the ' + NAME + '; choose the number, date or time it means.', listen: 'Hear the ' + NAME + ' read by a Filipino fallback voice; choose what it means. ' + VOICE_WARN };
    const draw = () => {
      const best = done()[gid + ':' + mode];
      box.innerHTML = '<div class="row num-bar">' + groupSelect('numqg', gid, true) +
        '<div class="seg" role="group" aria-label="Mode">' + modes.map(([k, t]) => '<button type="button" data-mode="' + k + '" class="' + (mode === k ? 'on' : '') + '" aria-pressed="' + (mode === k) + '">' + t + '</button>').join('') + '</div>' +
        '<button class="btn sm" id="numnew">New set</button>' + (best != null ? '<span class="pill' + (best >= 80 ? ' good' : '') + '">Best ' + best + '%</span>' : '') + '</div>' +
        '<p class="muted small">' + esc(INTRO[mode]) + ' Tricky rows come up twice as often.</p><div id="numq"></div>';
      const qbox = box.querySelector('#numq');
      const qs = numQs(mode, 10, gid);
      if (!qs.length) qbox.innerHTML = '<div class="notice">Not enough rows in this group yet. Choose another group or "Mixed".</div>';
      else App.runQuiz(qbox, qs, { onDone: (r, n) => { App.activity(10); const key = gid + ':' + mode, pct = Math.round((100 * r) / n); done()[key] = Math.max(done()[key] || 0, pct); App.save(); } });
      box.querySelector('#numqg').onchange = (e) => { gid = st.group = e.target.value; if (gid !== 'mixed') S().settings.numGroup = gid; App.save(); draw(); };
      box.querySelectorAll('[data-mode]').forEach((b) => (b.onclick = () => { mode = st.mode = b.dataset.mode; App.save(); draw(); }));
      box.querySelector('#numnew').onclick = draw;
    };
    draw();
  }

  /* ---------- In the clinic ---------- */
  function clinic(box) {
    const items = (D().clinical || []).filter((c) => c && c[0] && c[3] && (c[4] || []).length);
    let speed = 'natural';
    const hasVoice = !!window.speechSynthesis;
    const draw = () => {
      box.innerHTML = '<p class="muted">A patient, a relative or a nurse says a sentence with a number in it: a dose, a time, a date, how many days. Read the ' + NAME + ' sentence, then answer the question in English. The English translation appears after you answer.</p>' +
        (hasVoice ? '<p class="small muted num-warn">' + esc(VOICE_WARN) + '</p>' : '') +
        '<div class="row num-bar">' + (hasVoice ? '<div class="seg" role="group" aria-label="Speed">' + [['slow', 'Slower'], ['natural', 'Natural'], ['fast', 'Fast']].map(([k, t]) => '<button type="button" data-sp="' + k + '" class="' + (speed === k ? 'on' : '') + '" aria-pressed="' + (speed === k) + '">' + t + '</button>').join('') + '</div>' : '') +
        '<button class="btn sm" id="numcnew">New set</button>' + (done().clinic != null ? '<span class="pill' + (done().clinic >= 80 ? ' good' : '') + '">Best ' + done().clinic + '%</span>' : '') + '</div><div id="numcq"></div>';
      const qbox = box.querySelector('#numcq');
      if (!items.length) qbox.innerHTML = '<div class="notice">The clinic sentences are not in the app yet.</div>';
      else {
        const qs = pick(items, Math.min(10, items.length)).map(([akl, en, question, answer, wrong]) => ({
          q: akl, tlq: true, say: akl, sub: question, rate: RATES[speed], opts: [answer].concat(wrong.slice(0, 3)), a: 0, exp: en
        }));
        App.runQuiz(qbox, qs, { onDone: (r, n) => { App.activity(10); done().clinic = Math.max(done().clinic || 0, Math.round((100 * r) / n)); App.save(); } });
      }
      box.querySelectorAll('[data-sp]').forEach((b) => (b.onclick = () => { speed = b.dataset.sp; draw(); }));
      box.querySelector('#numcnew').onclick = draw;
    };
    draw();
  }

  // Daily mix (js/drills.js reads App.dailyExtra).
  App.dailyExtra = (App.dailyExtra || []).concat([['Numbers', () => App.numbersQs(1)]]);
})();
