(function () {
  const T = { neg: 'Make it negative', past: 'Put it in the past', future: 'Put it in the future', command: 'Make it a command' };
  const mk = (i, type, from, to, wrong, alt) => ({ id: 'tr-t' + i, type, instr: T[type] + '.', from, to, alt: alt || [], wrong, en: 'English ' + i, l: 'may-owa', why: 'Test why ' + i });
  const TR = [
    mk(1, 'neg', 'May kwarta ako.', 'Owa ako it kwarta.', ['Indi ako it kwarta.', 'Bukon ako it kwarta.', 'May kwarta pa ako.']),
    mk(2, 'neg', 'May tubi.', 'Owa it tubi.', ['Indi it tubi.', 'Bukon it tubi.', 'May tubi pa.']),
    mk(3, 'neg', 'Magkaon ako.', 'Indi ako magkaon.', ['Owa ako magkaon.', 'Ayaw ako magkaon.', 'Bukon ako magkaon.']),
    mk(4, 'past', 'Nagakaon ako.', 'Nagkaon ako.', ['Magakaon ako.', 'Magkaon ako.', 'Kaon ako.'], ['Nakakaon ako.']),
    mk(5, 'past', 'Nagatuon imaw.', 'Nagtuon imaw.', ['Magatuon imaw.', 'Magtuon imaw.', 'Tuon imaw.']),
    mk(6, 'past', 'Nagainom kita.', 'Nag-inom kita.', ['Magainom kita.', 'Mag-inom kita.', 'Inom kita.']),
    mk(7, 'future', 'Nagkaon ako.', 'Magakaon ako.', ['Nagakaon ako.', 'Kaon ako.', 'Nakakaon ako.']),
    mk(8, 'future', 'Nagtuon imaw.', 'Magatuon imaw.', ['Nagatuon imaw.', 'Tuon imaw.', 'Natuon imaw.']),
    mk(9, 'future', 'Nagsimba sanda.', 'Magasimba sanda.', ['Nagasimba sanda.', 'Simba sanda.', 'Nasimba sanda.']),
    mk(10, 'command', 'Nagakaon ka.', 'Kaon ka.', ['Nagkaon ka.', 'Magakaon ka.', 'Nakakaon ka.']),
    mk(11, 'command', 'Nagapungko ka.', 'Pungko ka.', ['Nagpungko ka.', 'Magapungko ka.', 'Napungko ka.']),
    mk(12, 'neg', 'Sin-o imaw?', 'Bukon imaw ni Juan.', ['Indi imaw ni Juan.', 'Owa imaw ni Juan.', 'Imaw si Juan.'], ['Bukon sin-o imaw.'])
  ];
  const P = (i, type, a, ea, b, eb, en) => ({ id: 'wp-t' + i, type, a, ea, b, eb, en });
  const WP = [
    P(1, 'opp', 'mayad', 'good', 'maeain', 'bad'), P(2, 'opp', 'dako', 'big', 'gamay', 'small'), P(3, 'opp', 'mainit', 'hot', 'matugnaw', 'cold'),
    P(4, 'opp', 'malipayon', 'happy', 'masubo', 'sad'), P(5, 'opp', 'mataas', 'tall', 'mababa', 'low'),
    P(6, 'syn', 'masubo', 'sad', 'malisod', 'sorrowful'), P(7, 'syn', 'dako', 'big', 'daeaka', 'large'), P(8, 'syn', 'gamay', 'small', 'diutay', 'tiny'), P(9, 'syn', 'mayad', 'good', 'manami', 'nice'),
    P(10, 'col', 'inom', 'drink', 'it tubi', 'water', 'drink water'), P(11, 'col', 'kaon', 'eat', 'it kan-on', 'rice', 'eat rice'), P(12, 'col', 'tuon', 'study', 'it leksyon', 'lesson', 'study the lesson'), P(13, 'col', 'basa', 'read', 'it libro', 'book', 'read a book')
  ];
  const GS = { tst: { title: 'Test gap set', eyebrow: 'Test · 10 gaps', blurb: 'Fixture.', intro: 'Fixture intro.', lesson: 'may-owa' } };
  const G = [1, 2, 3, 4, 5].map((i) => ({ q: '____ ako it kwarta ' + i + '.', en: 'I have no money ' + i + '.', a: 'Owa', opts: ['Owa', 'Indi', 'Ayaw', 'Bukon'], full: 'Owa ako it kwarta ' + i + '.', set: 'tst', why: 'Fixture.' }));
  const lock = (k, v) => Object.defineProperty(window, k, { get: () => v, set: () => {}, configurable: true });
  lock('DRILL_TRANSFORM_TYPES', T); lock('DRILL_TRANSFORM', TR); lock('WORD_PAIRS', WP); lock('DRILL_GAP_SETS', GS);
  let gaps;
  Object.defineProperty(window, 'DRILL_GAPS', { get: () => gaps, set: (v) => { gaps = Array.isArray(v) ? v.concat(G) : v; }, configurable: true });
})();
