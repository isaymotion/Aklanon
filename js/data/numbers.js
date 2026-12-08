/* Numbers, dates and time (#/numbers, 0.3.1; engine ported from Hablemos js/numbers.js). DRAFT, unreviewed.
   window.AKL_NUMBERS = { groups: [{ id, title, note, rows: [[label, aklanon, tricky?]] }],
                          clinical: [[aklanon, english, question, answer, [wrong, wrong, wrong]]] }
   Sources: lessons numbers-time and counting (Zorc pp. 163–166, 184, 190, 194, 201, 208; SR D. 49, 57, 60, 150, 151,
   261, 309). Native numbers are used for counting things; Spanish ones for age, money, the clock and dates, as in
   Tagalog. The Spanish loans are written in the Philippine way (bente, trenta, alas tres); the exact Kalibo spelling of
   each loan is the author's ◌. Group ids are permanent (they key best scores): append only. */
window.AKL_NUMBERS = {
  groups: [
    { id: 'native', title: 'Native numbers 1–10', note: 'For counting things: <i>daywang ka unga</i> two children. Watch the glottal stop in <i>ap-at</i> and <i>an-om</i> and the e sound in <i>isaea</i>, <i>waeo</i>, <i>napueo</i> (Zorc p. 163).',
      rows: [['1', 'isaea'], ['2', 'daywa', true], ['3', 'tatlo'], ['4', 'ap-at', true], ['5', 'lima'], ['6', 'an-om', true], ['7', 'pito'], ['8', 'waeo', true], ['9', 'siyam'], ['10', 'napueo', true]] },
    { id: 'spanish', title: 'Spanish numbers 0–20', note: 'For age, money and the clock, as in Tagalog: <i>kinse anyos</i> fifteen years old. Spelling as in Filipino ◌.',
      rows: [['0', 'sero'], ['1', 'uno'], ['2', 'dos'], ['3', 'tres'], ['4', 'kwatro'], ['5', 'singko'], ['6', 'sais'], ['7', 'syete'], ['8', 'otso'], ['9', 'nwebe'], ['10', 'dyes'], ['11', 'onse', true], ['12', 'dose', true], ['13', 'trese', true], ['14', 'katorse', true], ['15', 'kinse', true], ['16', 'disisais', true], ['17', 'disisyete'], ['18', 'disiotso'], ['19', 'disinwebe'], ['20', 'bente', true]] },
    { id: 'tens', title: 'Tens and big numbers', note: 'Ages and prices: <i>biyente e syete</i> 27 (Zorc p. 163). Spelling ◌.',
      rows: [['20', 'bente'], ['27', 'bente i syete', true], ['30', 'trenta'], ['40', 'kwarenta', true], ['50', 'singkwenta', true], ['60', 'sesenta', true], ['70', 'setenta', true], ['80', 'otsenta'], ['90', 'nobenta'], ['100', 'sien', true]] },
    { id: 'clock', title: 'The clock', note: '<i>ala una</i> for one o\'clock only; <i>alas</i> + Spanish number for the rest (SR D. 49, 261, 151). SR spells six o\'clock <i>alas says</i>; the plain number is <i>sais</i>.',
      rows: [['1:00', 'ala una', true], ['2:00', 'alas dos'], ['3:00', 'alas tres'], ['6:00', 'alas says', true], ['6:30', 'alas says e medya', true], ['6:45', 'minus kwarto para alas syete', true], ['8:00', 'alas otso'], ['11:00', 'alas onse'], ['12:00', 'alas dose']] },
    { id: 'when', title: 'Days and times of day', note: 'The time words of the history of the present illness (lesson numbers-time). <i>Ku</i> before a past day: <i>ku Lunes</i> last Monday (Zorc p. 166).',
      rows: [['now', 'makaron'], ['yesterday', 'kahapon'], ['last night', 'kabii', true], ['tomorrow', 'buwas', true], ['morning', 'aga'], ['noon', 'udto', true], ['afternoon', 'hapon'], ['night', 'gabii'], ['day', 'adlaw'], ['week', 'semana'], ['month', 'buean', true], ['year', 'dag-on', true], ['every day', 'adlaw-adlaw'], ['last Monday', 'ku Lunes', true]] },
    { id: 'months', title: 'Months and dates', note: 'Months are Spanish; a date is <i>pitsa</i> + Spanish number + <i>it</i> + month: <i>Pitsa dos it Enero</i> January 2 (SR D. 309).',
      rows: [['January', 'Enero'], ['February', 'Pebrero'], ['March', 'Marso'], ['April', 'Abril'], ['May', 'Mayo'], ['June', 'Hunyo'], ['July', 'Hulyo'], ['August', 'Agosto'], ['September', 'Septiyembre'], ['October', 'Oktubre'], ['November', 'Nobyembre'], ['December', 'Disyembre'], ['January 2', 'pitsa dos it Enero', true]] },
    { id: 'howmany', title: 'How many, how often, how long', note: 'Number + <i>ka</i> + noun; <i>tig-</i> = each; <i>-bisis</i> = times; NUMBER <i>ka</i> UNIT <i>eon</i> = for N … now / N … ago (Zorc pp. 165, 184, 190).',
      rows: [['two children', 'daywang ka unga'], ['three years now', 'tatlo ka dag-on eon', true], ['two weeks now', 'daywang semana eon'], ['five months now', 'limang ka buean eon', true], ['once', 'sambisis', true], ['twice', 'kaywa', true], ['how many times?', 'pilambisis', true], ['one at a time', 'tigsambato', true], ['two each', 'tigdaywa'], ['about five', 'manga lima', true], ['the third child', 'ikatlong unga', true], ['how many?', 'pila']] }
  ],
  clinical: [
    ['Tigsambato kada aga ag kada gabii.', 'One each morning and evening.', 'How many tablets each time?', 'One', ['Two', 'Three', 'Half a tablet']],
    ['Tigdaywa pagkatapos it pagkaon.', 'Two after meals.', 'When are they taken?', 'After meals', ['Before meals', 'At bedtime', 'When needed']],
    ['Sa tatlo pang adlaw, balik kamo.', 'Come back in three days.', 'Come back when?', 'In three days', ['In three weeks', 'Tomorrow', 'In two days']],
    ['Kinse anyos imaw.', 'He is fifteen.', 'How old is he?', '15', ['5', '50', '13']],
    ['Daywang semana eon.', 'Two weeks now.', 'How long has it been?', 'Two weeks', ['Two months', 'Two days', 'Two years']],
    ['Limang ka buean eon.', 'Five months now.', 'How long has it been?', 'Five months', ['Five weeks', 'Five days', 'Fifteen days']],
    ['Tatlo ka dag-on eon.', 'Three years now.', 'How long has it been?', 'Three years', ['Three months', 'Thirteen years', 'Three weeks']],
    ['Mga alas tres makaron.', 'About three o\'clock now.', 'What time is it?', 'About three', ['About two', 'About ten', 'About six']],
    ['Pitsa dos it Enero.', 'January second.', 'What date?', '2 January', ['2 February', '12 January', '2 June']],
    ['Sambisis lang.', 'Just once.', 'How many times?', 'Once', ['Twice', 'Three times', 'Never']],
    ['Ap-at ka unga.', 'Four children.', 'How many children?', '4', ['6', '8', '2']],
    ['An-om ka adlaw.', 'Six days.', 'How many days?', '6', ['8', '4', '10']],
    ['Ala una it hapon.', 'One in the afternoon.', 'What time?', '1 p.m.', ['1 a.m.', '11 a.m.', '2 p.m.']],
    ['Manga lima kanda.', 'About five of them.', 'How many people?', 'About five', ['Exactly four', 'About fifteen', 'About fifty']]
  ]
};
