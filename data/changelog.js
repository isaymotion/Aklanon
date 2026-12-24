/* What's New. Newest entry FIRST. version = semver string (also the key for the unseen badge on Home,
   the menu and the footer). date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   For every release: add an entry here, then bump APP_META.version (data/app-meta.js) and VERSION in sw.js. */
window.APP_CHANGELOG = [
  {
    version: '0.8.0',
    date: '2026-12-24',
    title: 'How to Use, with a guided tour',
    items: [
      { type: 'feature', text: 'New How to Use page in the menu: short guides to each part of the app. Tap Show me on a topic and the app points to the real buttons, one step at a time. New users are offered a short tour the first time they open the app.', href: '#/how-to-use' }
    ]
  },
  {
    version: '0.7.0',
    date: '2026-12-23',
    title: 'Cleaner top bar and Home',
    items: [
      { type: 'update', text: 'Cleaner top bar on phones, the same as the Kaplan and Stahl apps: menu, back, forward, the app name, a search button and Aa. Tap the search button to search; Cancel closes it.' },
      { type: 'update', text: 'Light, dark and match device now sit in Aa on phones, with text size and colour.' },
      { type: 'update', text: 'Calmer Home: search, your next lesson, today’s review, then the interview sections and drills.' }
    ]
  },
  {
    version: '0.6.0',
    date: '2026-12-17',
    title: 'Save the app for offline use',
    items: [
      { type: 'feature', text: 'New Offline copy panel at the bottom of every page, under Back up your data: see whether the whole app is saved on this device, how big it is and whether an update is waiting, then download it (or remove it) in one tap. Once saved, the app opens with no signal.' }
    ]
  },
  {
    version: '0.5.1', date: '2026-12-16', title: 'Immersion: listening log, ear guide and children\'s readers',
    items: [
      { type: 'feature', text: 'Listening log at the top of the Immersion page: add 5, 10, 15 or 30 minutes after you listen, see today, this week and a seven-day bar chart. Logged time counts toward your streak. Each source card now shows when you last opened it.' },
      { type: 'feature', text: 'Ear guide (Immersion → Ear guide): "Is it Aklanon?", a table of 15 tell-tale words beside their Hiligaynon and Tagalog forms (ro / ang / ang, owa / wala / wala, baeay / balay / bahay …) so you can tell which language a Kalibo speaker has switched into; and five "Listen for these words" lists, from the small words in every sentence to the particles that carry the tone, to tick off as you hear them. Every word opens its dictionary entry; ticks are in the backup.' },
      { type: 'content', text: 'Six new reading sources: children\'s stories in Akeanon and Filipino from the National Commission for Culture and the Arts, four DepEd mother-tongue readers and primers in Akeanon, and Wikijunior on Aklanon (29 sources in all).' }
    ]
  },
  {
    version: '0.5.0', date: '2026-12-16', title: 'Immersion: Kalibo radio, YouTube and reading, with a look-up box',
    items: [
      { type: 'feature', text: 'Immersion (Practice → Immersion, also in the menu): real Aklanon to watch, hear and read, sorted by level (Starter, Learner, Native). Watch: seven short word and phrase lessons on YouTube (some compare Aklanon with Tagalog) and a full-length film dubbed in Aklanon. Listen: Bombo Radyo Kalibo (web stream), Energy FM Kalibo and Radyo Todo Aklan, and downloadable Aklanon recordings. Read: the 1969 dictionary and 1968 grammar this app is built on, the Peace Corps course page, Glosbe, Omniglot, a native speaker\'s phrase blog, the 2023 Aklanon Bible, an Aklanon literature archive and Panay News. Each card says which language you will actually hear, because Kalibo media mix Aklanon with Filipino and English.' },
      { type: 'feature', text: 'YouTube videos can play inside the app (Play here); the player is created only when you tap it and closes when you leave the page. Star the sources you use and they collect under Mine; stars are in the backup.' },
      { type: 'feature', text: 'Look up a word you hear: a box at the top of the page searches this app\'s dictionary and, when the word is not there, offers Glosbe (marked unchecked). A Captions tab explains honestly that no caption or translation tool handles Aklanon yet (Google Translate has Hiligaynon, not Aklanon), and how to slow a video down instead.' },
      { type: 'content', text: 'Ported from Hanashimashō. Every link was opened on 16 December 2026. These sites are not controlled by this app; tell us if one stops working.' }
    ]
  },
  {
    version: '0.4.2', date: '2026-12-16', title: 'The eight later interview sections checked against the sources',
    items: [
      { type: 'correction', text: 'Words in the mania, anxiety, trauma and substance sections that are not in the Aklanon dictionary (Salas Reyes et al. 1969) were replaced with the attested forms: recently = karonday (not kang mga nagligad nga adlaw); before = kato anay (not sadto); more … than = mas … sa (not kaysa, Zorc p. 178); for example = pananglitan (not halimbawa, which the dictionary marks as Tagalog); special power = pinasahi nga gahom (not espesyal nga gahum); worried = nagahawag (not nagakabalaka); how many times = pilambisis, a few times = pila ka bisis, just once = sambisis lang (not beses); other people = iba nga tawo (not ibang tawo). The phrase order is unchanged, so flashcards keep their progress.' },
      { type: 'correction', text: 'Changed likely replies, so a review flag on the old wording will not carry over: Kato anay huo, makaron owa eon; Pila ka bisis sa isaea ka semana; Sambisis lang sa isaea ka semana; Pila ka bisis sa isaea ka adlaw; Nagahawag ako; May misyon ako halin sa Makaako; Natabo eon raya kato anay, pero nag-ayad man.' },
      { type: 'correction', text: 'Lessons: please is kon sarang or kon pwede, or anay (the dictionary marks palihog as Hiligaynon); since then = halin kato; how many times a week = Pilambisis sa isaea ka semana?; three times a day = tatlong bisis sa isaea ka adlaw.' },
      { type: 'content', text: '4 dictionary entries checked against Salas Reyes et al.: pananglitan (for example), kon sarang (please, if possible), nagahawag (worried), dapat (should). Power is now spelled gahom everywhere (was gahum in one place).' }
    ]
  },
  {
    version: '0.4.1', date: '2026-12-16', title: 'The first six interview sections checked against the sources',
    items: [
      { type: 'correction', text: 'The opening, history, depression, suicide, psychosis and closing sections were written before every word was checked against the Aklanon dictionary (Salas Reyes et al. 1969). They have now been checked, and words not found there were replaced: recently = karonday (not kang mga nagligad nga adlaw); before = kato anay (not sadto); concentrate = magpanumdum (not mag-pokus, halimbawa); a burden = maawat (paeas-anon means problems, worries); hope = pageaom (not paglaom); how many times = pilambisis (not pila ka beses); alone = saeanhon (not isaeahanon); bewitched = nabarang and an evil spirit = maeain nga kaeag (not kulam, ispirito); special = pinasahi (not espesyal); worried = nagahawag (not nagapabalaka); God = Makaako (not Ginoo); take care = Mag-andam (not Mag-amping); please = anay (not palihog); liwat (again) and sa palibot were dropped. The phrase order is unchanged, so flashcards keep their progress.' },
      { type: 'correction', text: 'Changed likely replies, so a review flag on the old wording will not carry over: Natabo eon raya kato anay; Indi ako makapanumdum; Maawat lang ako sa pamilya ko; Owa eon it pageaom; Nagtinguha ako kato anay; Nahadlok ako sa Makaako; Nabarang ako; Pilambisis ko imnon?; Owa ako it amo raya nga isip.' },
      { type: 'content', text: '6 dictionary entries checked against Salas Reyes et al.: pageaom (hope), maawat (burdensome), karonday (recently), pinasahi (special), Makaako (God), andam (be careful). sadto, palihog and boses are now flagged ⚑ (not found); kabuhi now cites Zorc; panumdum also gives concentrate.' },
      { type: 'update', text: 'The two worked consultations (a woman who is always sad, a young man who hears voices) use the corrected lines.' }
    ]
  },
  {
    version: '0.4.0', date: '2026-12-15', title: 'Colour themes',
    items: [
      { type: 'feature', text: 'Colour themes: tap Aa to pick one of 12 colours for the app — App colour, Pocket LCD, 8-bit Red, Indigo, Pastel, Sepia, High contrast, OLED black, Ube, Mango, Jeepney and Manila Bay sunset. Each works in light and dark mode (Pocket LCD is light only, OLED black is dark only). Your choice is saved on this device and in backups.' }
    ]
  },
  {
    version: '0.3.2', date: '2026-12-09', title: 'Two more worked consultations: depression and psychosis',
    items: [
      { type: 'content', text: 'Two new Conversations lessons (45 in all), also listed under Psychiatry: a first visit with a woman who is always sad (sleep, appetite, interest, guilt, then the suicide questions, a plan and a follow-up date), and a first visit with a young man who hears voices (his mother\'s history, then voices, commands, persecution, bewitchment and how sure he is, asked alone). Every line comes from the existing sections and is marked as a draft.' },
      { type: 'content', text: '6 dictionary entries checked against Salas Reyes et al.: masunson (often), hinali (suddenly), amat-amat (little by little), bugtaw (be awake), tinguha (try, attempt), sigurado.' },
      { type: 'correction', text: 'Cry is tangis in Aklanon; hibi is Hiligaynon. The depression question "Do you cry more than usual?" is now Masunson kamo nagatangis makaron? (madalas and kaysa are not in the Aklanon dictionary), and the reply is Permi ako nagatangis.' },
      { type: 'correction', text: 'kulam (sorcery) was marked as attested but is not in Salas Reyes or Zorc: it is now flagged ⚑. The attested Aklanon word is barang (to be bewitched), used in the new psychosis lesson.' }
    ]
  },
  {
    version: '0.3.1', date: '2026-12-08', title: 'Older adults section, four new lessons, numbers drill',
    items: [
      { type: 'content', text: 'New section Older adults, 18 phrases: greeting the older person first and slowly, then with the caregiver (onset and course of forgetting, repeating questions, getting lost, bathing, eating and the toilet, who handles money and medicines, falls and dizziness, night confusion, seeing or hearing things, theft accusations, illnesses and medicines, hearing and sight), then alone with the older person (loneliness, wishing to be dead, shouting, hitting or use of their money or pension, being left without food or medicine, who should decide for them), and the caregiver\'s own strain. 11 likely replies on the point board.' },
      { type: 'content', text: 'Four new lessons (43 in all): Words: children, school and growing up; Words: old age, memory and caregiving; and a new Conversations unit with two worked first visits (a mother and her son; an older woman and her daughter), also listed under Psychiatry.' },
      { type: 'feature', text: 'Numbers, dates and time (Practice): learn native numbers, Spanish numbers, the clock, days, months and dates, and how many / how often / how long, then quiz them (read, reverse, listen with the Filipino fallback voice) or answer questions about clinic sentences such as Tigsambato kada aga ag kada gabii. One numbers question joins the daily mix.' },
      { type: 'content', text: '9 dictionary entries checked against Salas Reyes et al.: mulianon (senile), gueang, taeang (get lost), kasilyas, pinsyon, pakaon, hingit, baston, usoy (look for; SR marks pangita as Hiligaynon). magueang now also gives old, elderly; bati (hear) is now confirmed in SR.' },
      { type: 'correction', text: 'Feed is pakan-a, not pakaona (SR: Pakan-a ro eapsag): fixed in the causative lesson and the pa- drill. gamay (small) is flagged ⚑: SR has it only as tentacle; sangkiri is the attested a little.' }
    ]
  },
  {
    version: '0.3.0', date: '2026-12-06', title: 'Sidebar button and full screen',
    items: [
      { type: 'feature', text: 'On iPad and computers, a new sidebar button sits at the left of the top bar: press once to hide the menu, again for full screen (top bar, menu and bottom tabs hidden, the page across the whole screen), and the round button in the top-right corner or Esc brings everything back. The menu now stays open beside the page from 1000px wide, Recent pages show at the top of it on computers too, and Ctrl+\\ (Cmd+\\ on a Mac) presses the sidebar button.' }
    ]
  },
  {
    version: '0.2.8', date: '2026-11-19', title: 'Handout fix: the ɣ sound sign',
    items: [
      { type: 'correction', text: 'PDF handouts showed a box instead of ɣ (the sign for the Aklanon e sound) in the Say column of the Sounds and spelling lesson: the PDF font had no such letter. The small marks font now includes it.' }
    ]
  },
  {
    version: '0.2.7', date: '2026-11-19', title: 'Children and adolescents section; more grammar and vocabulary drills',
    items: [
      { type: 'content', text: 'New section Children and adolescents, 21 phrases: with the parent (why they came, who raises the child, pregnancy and birth, breastfeeding and milestones, fever with shaking, school, the teacher\'s report, friends and bullying, obedience, lying and stealing, discipline, bedwetting and nightmares), then with the child alone (confidentiality and its limits, an abuse screen, secrecy and blame) and a short HEADSS interview for adolescents. 11 likely replies on the point board.' },
      { type: 'content', text: '21 dictionary entries, each checked against Salas Reyes et al. first: kamang, partera, maestra, eskwelahan, sunlog, masinueundon, sunod, tuman, ealis, eahog, bulingag, silot, ihi, kameot, pae-at, pasuso, hampang, bakuna, kurot, binata, gamit. eskwela now says what SR says (student; Kalibo nagaeskwela = goes to school).' },
      { type: 'feature', text: 'Change the sentence (Grammar drills): 46 sentences to make negative, past, future, habitual, a command or prohibition, respectful, a question, can/cannot, or another focus. Choose from four or type the answer.' },
      { type: 'feature', text: 'Six new Fill-the-gap drills: Choose the focus, Can/could/happened to (maka-, naka-, hi-), Have someone do it (pa-), Feelings are verbs (statives), Build the word, and Squeezed words (imna, nasaktan, ring). They are in the daily mix and the drills worksheet.' },
      { type: 'feature', text: 'Unit review: twelve questions from the quizzes of one lesson unit, with links back to the lessons you missed.' },
      { type: 'feature', text: 'Vocabulary practice: Word pairs (22 opposites, 11 similar words with the difference explained, 12 words that go together) and In context (choose the word missing from a sentence of the app).' },
      { type: 'content', text: 'More items in the existing drills (cloze 30, build 22, find the mistake 33, translate 30) and Practise a lesson for seven more lessons: focus, choosing a focus, verbs III, word building, sound changes, sounds and pronunciation (25 lessons in all).' },
      { type: 'update', text: 'Totals: 39 lessons, 13 sections, 163 phrases, 1,207 dictionary entries. Next: elderly.' }
    ]
  },
  {
    version: '0.2.6', date: '2026-11-19', title: 'Grammar drills, vocabulary practice and printable handouts',
    items: [
      { type: 'feature', text: 'Grammar drills (Practice → Grammar drills), as in Usap Tayo but written for Aklanon: Respectful or everyday?, Choose the marker (ro, ku, it, sa; si, ni, kay), Build the sentence, Find the root, Find the mistake (with a set of Tagalog and Hiligaynon slips: salamat, siya, hindi, sugod, kapoy, madamo, dito, baso, buong, ulo), Say it in Aklanon (typed, several answers accepted), Owa, indi, ayaw or bukon?, Ako, ko or akon?, Choose the question word, Choose the small word, Choose the aspect, and a Daily mix. About 180 items, each sentence from a lesson example or an attested pattern, with Zorc pages where the book has it.' },
      { type: 'feature', text: 'Practise a lesson: ten gap sentences from a lesson\'s own examples, from the lesson page (Practise this lesson) or the drills page. Eighteen grammar lessons have it: nine built automatically from their example tables, nine with hand-written items.' },
      { type: 'feature', text: 'Vocabulary practice: match the pairs, type the word, hear the word (Filipino fallback voice) and odd one out, from the dictionary, with My mistakes.' },
      { type: 'feature', text: 'Printable handouts with PDF download: every lesson (Print handout under the title: the lesson, a quiz worksheet, the lesson\'s gap sentences and an answer key), a drills worksheet with key, and a psychiatry phrase handout (choose sections, respectful, everyday or both, English shown, hidden or as a key, with the likely patient replies). Every page carries the draft notice; the ◌ and ⚑ marks are kept in the PDF.' },
      { type: 'update', text: 'The app now downloads about 2 MB more on first visit (the PDF maker), so handouts work offline.' }
    ]
  },
  {
    version: '0.2.5', date: '2026-11-19', title: 'Family informant section; sugod corrected to umpisa',
    items: [
      { type: 'content', text: 'New section Family informant (collateral history), 15 phrases: who the informant is and how well they know the patient, a private talk with a promise not to repeat what they say, what changed and when, the usual self before the illness, sleep, eating and work, talking or laughing alone, anger and violence, talk of death, wandering, and whether the family has had to tie up or lock in the patient (balighot, trangka), vices (bisyo), past episodes and medicine, family history (panubli-on), the family\'s own explanation and the kurandero or albularyo, and who will look after the patient and bring them back. With 11 point-board replies for the informant.' },
      { type: 'content', text: '13 dictionary entries, each checked against Salas Reyes et al. first: umpisa, trangka, balighot, atipan, uyon, bisyo, bagwas, kambyado, panubli-on, lagaw, ampon, basag, barang. kaibahan (companion) now cites SR and Zorc. Two traps found: utod means a piece of something (sibling is igmanghod), and buong (break) is Hiligaynon (Aklanon basag, pusa\').' },
      { type: 'correction', text: 'sugod does not mean "start" in Aklanon: Zorc lists it as "enter, go into", and the start sense is Hiligaynon. The Aklanon word is umpisa (SR: Umpisahi ring obra, Start your work). Changed everywhere: Kan-o nag-umpisa? (When did it start?) in the history section, the anxiety section, one point-board reply and seven lesson examples; the everyday-verbs lesson now pairs umpisa with tapos.' },
      { type: 'update', text: 'Totals: 39 lessons, 12 sections, 142 phrases, 1,186 dictionary entries. Next: children, elderly.' }
    ]
  },
  {
    version: '0.2.4', date: '2026-11-19', title: 'Seven more lessons and 232 dictionary entries from Zorc',
    items: [
      { type: 'content', text: 'Four grammar and culture lessons from the last unused chapters of Zorc: Pronunciation II (the e sound against y, l and g; glottal-stop minimal pairs such as bug-at heavy vs bughat relapse; the o/u spelling rule; stress pairs); Three Aklanons and a thousand loans (town, age and prestige dimensions, how Spanish, English, Chinese, Tagalog and Hiligaynon words are reshaped, and the dictionary\'s tags [Sp] [Hil] [Akl:] [Oak] [slg]); Sentence patterns (predicate first, ro vs do, persons are never direct objects, ku definite vs it indefinite, two-topic sentences, hay inversion and emphasis, may for there-is and has); Counting II (ka, ika- ordinals, bisis and kaywa, tig- distributives, money from kwarta to piso, the Spanish clock, dates, and age with idad).' },
      { type: 'content', text: 'Three more Vocabulary lessons built from the dictionary: house, food, town and getting around; the everyday verbs (moving, giving and taking, speaking and thinking); describing people and things (opposites and Zorc\'s character adjectives).' },
      { type: 'content', text: '232 dictionary entries, mostly words taken from Zorc\'s own example sentences with page citations (tinapay, karne, sueod, kilid, uyahon face, osoy look for, hakwat, subeang, hueam, sugo, pilit, kasayod, hibayag, hangae, hueay, kalisdanan, pangalisod, kamatayon, pakamatay, kinabuhi, kabulig, kasimanwa, mataeaw, matinahuron, mabinuligon, tawohon haunted, utang, ilong, ngipon, gatas, saging, apo, eapsag baby, daeaga, ilo, tulay, kalye, daean, saeog, baril, puti, dueom, human, duea lose, wad-an bereaved, eumos drown, batasan manners, tinun-an education, the weekdays, man-o how much, idad, bisis, tig- and ika- forms, libo, piso, salapi, medya, alas, manga about, pangidaron…). Now 1,173 entries in all.' },
      { type: 'correction', text: 'Lesson 32: the money question is man-o (with a glottal stop); mano means the right side.' },
      { type: 'update', text: 'Totals: 39 lessons, 11 sections, 127 phrases, 1,173 dictionary entries. The grammar has now been read end to end; what remains are its formal definitions and the appendix.' }
    ]
  },
  {
    version: '0.2.3', date: '2026-11-19', title: 'Cognition section',
    items: [
      { type: 'content', text: 'New section Cognition: orientation, memory, attention — a bedside screen in MMSE order with 13 phrases: schooling first, orientation to time (pitsa, buean, dag-on) and place, president and mayor, registration of three words (baeay, lapis, isda), months backwards or serial sevens from isaea ka gatos, recall, naming, repetition using Zorc\'s own greeting (Mayad nga agahon kinyong tanan), a three-stage command (tuo nga alima, piloa, ibutang sa lamesa), reading and writing, and a judgement question set on a Kalibo road. 9 point-board replies (Indi ko madumduman; Ta-o ko; Owa ako makaeskwela…) and 14 dictionary entries (lapis, papel, yabi, relo, tuo, presidente, meyor, ta-o, dayon, hasta, baeot-baeot, kwenta…). pilo, tunga and piyong carry ⚑.' },
      { type: 'update', text: 'Totals: 32 lessons, 11 sections, 127 phrases, 943 dictionary entries. Next: collateral, children, elderly.' }
    ]
  },
  {
    version: '0.2.2', date: '2026-11-19', title: 'Eleven more lessons and 177 dictionary entries',
    items: [
      { type: 'content', text: 'Five grammar lessons from the parts of Zorc not used before: Why words change shape (the ten sound changes: imna, kan-on, pamahaw, panumdum, the rang/ring/raa contractions); Choosing a focus (roles, the two book paradigms, the idioms that must be object focus, why all-actor-focus sounds childish); Reading the dictionary (the full tense set, owa + mag- past vs indi + mag- future, manog-, the participle, and what RV1–RV9, ST1–ST5, CV and DV mean); Doing a lot, doing together, becoming (pang-, mang- occupations, maging-, mag- kin pairs, makig- sharing, -in- languages, the ka-/-eV-/-in-/-ilin- qualifiers); Question words II and the time markers (kan-o vs hin-uno, Sino ro imong ngaean, haman, mauno, ku/it/sa, mga and ka, the Kalibo sin- quotative, ka-…-ta exclamations).' },
      { type: 'content', text: 'A new Vocabulary unit of six thematic word lessons drawn only from verified dictionary entries, each with Tagalog beside Aklanon, book example sentences and a quiz: the body and its complaints; feelings and states of mind; family, people and address; time, frequency and the daily round; illness, medicine, healers and the unseen; drink, money, work and trouble.' },
      { type: 'content', text: '177 more dictionary entries from a second pass over the OCR (now 929 in all): hanabo (accident), bughat (relapse), batyag (root of pamatyag), higugma, kabubut-on (inner self), panghayhay (sigh), hapot and danga-danga (pant), eadway (froth at the mouth), eigot-eogot (grind the teeth), paldado, walid, kutis, pisngi, siko, singad, sid-ot (hiccup), baeo (widow), kaeasaeon, primo/prima, panugangan, ginikanan, pamahaw, ihapon, sweldo, haega, renta, presohan, kastigo, supeot (bully), pahog, abuso, swerte, kataeigman, pangadyi-on, and many more.' },
      { type: 'update', text: 'The three older lessons with 5–6-column tables (focus, aspect, numbers and time) were split so nothing clips on a phone. Totals: 32 lessons, 10 sections, 114 phrases, 929 dictionary entries.' }
    ]
  },
  {
    version: '0.2.1', date: '2026-11-19', title: 'Substances section',
    items: [
      { type: 'content', text: 'New interview section Alcohol, tobacco, betel and drugs: 12 phrases in both registers — the local drinks (tuba, beer, gin), the three AUDIT-C questions (how often, how much in bottles or tagayan, six or more in one sitting), the CAGE ideas (cut down, complaints, trouble caused, morning drinking and the Aklanon hangover idiom pasuebo), withdrawal (shaking, sweating, seeing things), cigarettes per day and mama (betel), shabu and marijuana with a face-saving \'even once\', and pharmacy medicines without a prescription. 11 point-board replies including the usual minimising answers; 17 dictionary entries (alkuhol, bote, tagayan, makahilong, paeahilong, pasuebo, abano, binga, apog, apyan, droga, anad, abyan, problema, reklamo, okasyon, reseta). A note warns that baso means foolish in Aklanon, not glass.' },
      { type: 'update', text: 'Totals: 10 sections, 114 phrases, 751 dictionary entries. Next: cognition, collateral, children, elderly.' }
    ]
  },
  {
    version: '0.2.0', date: '2026-11-19', title: 'Nine new grammar lessons and 343 dictionary entries from the reference books',
    items: [
      { type: 'content', text: 'Lessons 13–21, written from a fresh OCR of Zorc & de la Cruz (1968) with page-cited examples: Feelings are verbs (stative verbs na-/ma-, ka- nouns, maka- adjectives); Can, happened to, and commands (maka-, hi-, the four imperatives, polite and negative commands); pa- causative (feed, remind, have the doctor called); Adjectives (degrees, ka- intensive, comparison, qualifiers, illness adjectives in -an/-on); Whose, which and where (pronoun table, possession, nga as relative, relator nouns); Hedges and colour (basi, siguro, kunta, matsa, gali, abi, makon, mana, tags, Zorc\'s Aklanon-to-Pilipino key); Joining ideas (ag, ukon, pero, kon, agod, bisan, samtang, bangod, busa); When, how and where (time words, manner with it, the four-distance place words); Making words (pag-, ka-…-an, ka-…-on, kina-, ig-, mag-, isigka-, mang-, paea-, taga-). Each ends with a clinical note and a four-question quiz.' },
      { type: 'content', text: 'New dictionary file dict-clinical.js: 343 entries selected by hand from about 8,600 OCR\'d headwords of Salas Reyes, Zorc & Prado (1969), restricted to body, health, feelings and mental states, family, people, daily life, time and common verbs and adjectives; each headword re-checked against the OCR, each with an SR page reference and a Tagalog equivalent where the author is confident. Examples: binhod (numb limb), atipiyong (feel faint), dikeong (relapse), hageok (wheeze), eignat (fever), igit (diarrhea), paeapo (stomach ache), uli-anon (senile), himamatyon (dying), buringot (moody), konsumido (worried), kueuyapan (high-strung), hawag (anxious), mikot (feelings hurt), mas-ot (hard feelings), taka (fed up), hidlaw (miss someone), palhi (shy), pikon, tamilay (weak from low spirits), nam-an (lose hope), manogbarang (sorcerer), maligno, gaba, wakwak, tandok, and family terms (igmanghod, magueang, subang, manghod, hipag, payaw, panugangan, ginikanan, tiya, tiyo). Headwords whose OCR spelling was normalised say so in the note.' },
      { type: 'correction', text: 'lipong (dizzy, faint) is attested in SR after all (ST2) and returns to the dictionary beside hilo and mabuyog; baeaka (concern, help) is listed as the Aklanon root behind Kalibo kabalaka.' },
      { type: 'update', text: 'Totals: 21 lessons, 9 sections, 102 phrases, 734 dictionary entries. Version 0.2.0 marks the end of the first content phase; next: substances, cognition and collateral sections, and the native-speaker review list (#/review).' }
    ]
  },
  {
    version: '0.1.6', date: '2026-11-19', title: 'Trauma section',
    items: [
      { type: 'content', text: 'New interview section Trauma and its aftermath: 12 phrases in both registers — a normalising gateway (accident, typhoon, beatings at home, something done to the patient), permission to skip details, timing (kato anay), intrusion (memories coming back uman, nightmares tupay), avoidance (likaw, padumdum), arousal (on guard, startle kigbot, sleep, anger), numbing and detachment, self-blame (saea, hinuesoe), whether it is still happening and whether home is safe now, and a closing that returns control to the patient. 11 point-board replies with risk notes; 23 new dictionary entries, each checked against the Aklanon dictionary (bagyo, linog, bunae, hampak, sampae, abuso, pahog, siyagit, igbata, kato anay, uman, padumdum, tupay, bangungot, kigbot, saea, parehas, maeain, madali, hinay, kalma, linong, saeanhon). Two draft forms carry a ⚑: kigbot (noisy line) and sang-una.' },
      { type: 'update', text: 'Totals: 9 sections, 102 phrases, 392 dictionary entries. Next: substances, cognition, collateral, children, elderly.' }
    ]
  },
  {
    version: '0.1.5', date: '2026-11-19', title: 'Source verification against the Aklanon dictionary',
    items: [
      { type: 'correction', text: 'Every dictionary entry was checked against the 1969 Aklanon dictionary (Salas Reyes, Zorc & Prado, ERIC ED145704) and the 1968 grammar, read from a fresh OCR of the scans. Words that turned out to be Hiligaynon, with the attested Aklanon form now used throughout the phrases, replies and lessons: salamat → saeamat; tambae → bueong (medicine); kulba → kueba (fear, nervousness); pirme → permi; kun kaisa → kon amat; talagsa → paeangta; kapoy → gaoy (tired); madamo → abo (many); dugay → buhay (long time); lipong → hilo; baehas → hueas (sweat); atake → ataki; multo → mueto; dako → bahoe; diutay → sangkiri; matugnaw → maeamig; hibi → tangis; butig → puril; dumdom → dumdum; tagipusuon → tagipuso-on; hunahuna → huna-huna; baba → ba-ba; delikado (which means fragile in Aklanon) → may peligro; palengke → tindahan.' },
      { type: 'update', text: 'About 100 dictionary entries now carry an SR page reference instead of being unmarked drafts (e.g. dughan, dueonggan, husto, matuod, likaw, budlay, kusog, dasig, pahuway, tungod, atubangan). 20 attested words added: himud-os (worry), kuyap, nirbyos, mabuyog, kalipay, hinuesoe (regret), hangos, mabahoe, kiri, mabuhay, kabuhay, dominggo, kurandero, kahilapit, eamig, hukom, baeabag, ugali, gihapon, loko. 369 entries in all.' },
      { type: 'update', text: 'Still draft and not found in the dictionary: kabalaka (worry; Aklanon himud-os is attested), buang, upang, gwa, kaimaw, untat, sugod, intindi, istorya, pasyente, boses, semana (attested only in the grammar), sugal, misyon, kinaandan, palibot, basol, hugot, sakay. The draft banner and ⚑ flags stay until a native speaker reviews.' }
    ]
  },
  {
    version: '0.1.4', date: '2026-11-19', title: 'Anxiety section',
    items: [
      { type: 'content', text: 'New interview section Anxiety, worry and panic: 13 phrases in respectful and everyday register covering generalised worry (content, control, six-month duration, muscle tension and sleep), panic attacks (sudden onset, pounding heart, shaking, breathlessness, dizziness and sweating, fear of dying or going mad, duration, cued or unexpected), agoraphobic fears with Kalibo examples (crowds, the palengke, the jeep, being far from home), avoidance and impairment, social fear of being watched or judged, and caffeine, alcohol or pharmacy sedatives taken for the nerves; 11 point-board replies with clinical notes; 34 new dictionary entries (ginakulbaan, kahadlok, butang, gagmay, mabudlay, tungod, hugot, abaga, gulpi, kurog, baehas, atake, likaw, upang, gwa, bantay, husga, atubangan, kaimaw, nahuya, botika and others, with Tagalog equivalents). All lines are unreviewed draft; Western Bisayan forms not yet found in Zorc (mabudlay, baehas, likaw, upang, gwa, hugot, kurog) are named in the notes for the reviewer.' },
      { type: 'update', text: 'Totals: 8 sections, 90 phrases, 349 dictionary entries. Next: trauma, substances, cognition, collateral, children, elderly.' }
    ]
  },
  {
    version: '0.1.3', date: '2026-11-13', title: 'Menu scrolling fixed',
    items: [
      { type: 'correction', text: 'The menu that opens from More now scrolls on phones and tablets. Before, it was taller than the screen and could not be scrolled, so the items at the bottom of the list (such as Settings and About) could not be reached from it.' }
    ]
  },
  {
    version: '0.1.2', date: '2026-11-13', title: 'Hospital details file',
    items: [
      { type: 'update', text: 'Added data/hospital.js, the per-site settings file the shared design uses (hospital name, program, form numbers, crisis line). No hospital is named yet, so only the crisis line shows; the About page now reads NCMH 1553 and the alternate mobile numbers from it.' }
    ]
  },
  {
    version: '0.1.1', date: '2026-11-08', title: 'Mania section',
    items: [
      { type: 'content', text: 'New interview section Elevated mood and DIGFAST (mania): 12 phrases in respectful and everyday register screening a distinct period of elevated or irritable mood, duration, decreased need for sleep, talkativeness, racing thoughts, distractibility, increased activity, grandiosity, spending and risk-taking, prior episodes and collateral; 11 point-board replies with clinical notes; 26 new dictionary entries (sadya, masadya, kusog, madasig, dugay, gasto, baligya, basol, gahum, maaeam, kinaandan, pasikat and others, with Tagalog equivalents). All lines are unreviewed draft; words attested in Zorc & de la Cruz are marked Z.' },
      { type: 'update', text: 'Totals: 7 sections, 77 phrases, 315 dictionary entries. Next: anxiety, trauma, substances, cognition, collateral, children, elderly.' }
    ]
  },
  {
    version: '0.1.0', date: '2026-11-08', title: 'First draft: engine fork from Usap Tayo',
    items: [
      { type: 'feature', text: 'Mag-istorya Kita ("let’s talk" in Aklanon) runs on the same engine as Usap Tayo: Home, Lessons with quizzes, Dictionary with root search, universal search, Flashcards (topic and psychiatry decks, My mistakes), the Psychiatry phrase sections, Point board, Listening drill, Practice, Progress, Settings, backup, theme and text size, offline use and install to home screen.' },
      { type: 'feature', text: 'Draft banner on every page with a Why? note, and a ⚑ review flag on every phrase and point-board reply. Flagged lines, with your comments, are listed under App → For review, ready to copy for a native Akeanon speaker.' },
      { type: 'feature', text: 'Dictionary entries and flashcards can show the Tagalog equivalent (TL:), since the learner already speaks Tagalog.' },
      { type: 'content', text: '12 contrastive grammar and culture lessons for Tagalog speakers (sounds and the Aklanon e; markers; pronouns; demonstratives; may/owa and the four negators; question words; verb focus; aspect; particles; numbers and time; respect without po; real Kalibo speech and interpreting), each with a quiz, citing Zorc & de la Cruz 1968 by page.' },
      { type: 'content', text: '6 interview sections, 65 phrases (opening, HPI, depression, suicide risk, hallucinations and delusions, closing), point-board replies for each plus the common groups and a spoken 0–10 scale, and a 289-entry core and clinical dictionary with Tagalog equivalents. All Aklanon is an unreviewed draft built from published sources; lines marked ◌ in the lessons are reconstructions.' },
      { type: 'update', text: 'Deferred: the remaining interview sections (mania, anxiety, trauma, substances incl. tuba and betel, cognition, collateral, children, elderly), a larger dictionary, an Aklanon verb trainer, recorded audio by a native speaker (there is no Aklanon text-to-speech voice), case simulations, ward tools and printable handouts.' }
    ]
  }
];
