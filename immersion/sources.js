/* Immersion sources (0.5.0). Shape as in Hanashimasho immersion/sources.js, plus levels, ccLangs, speaks, lookup, intro.
   ids are permanent: append only. Links checked 16 Dec 2026 (pages fetched; YouTube videos confirmed through YouTube's oEmbed, which also means they can be embedded). 0.5.1: im-024…029 (children's readers, Wikijunior) confirmed from search results on 16 Dec 2026, not fetched (fetch limit); re-open them on the next pass.
   0.5.1 adds guide {intro, contrastNote, contrast [[akl, hil, tl, en]], listenNote, listen [{title, lv, note?, words[]}]}: every listen word must be a dictionary headword.
   Outside js/data on purpose (no Aklanon content here is used in drills). */
window.IMMERSION = {
 "checked": "2026-12",
 "lang": "akl",
 "levels": [
  "Starter",
  "Learner",
  "Native"
 ],
 "ccLangs": [
  [
   "en",
   "English"
  ]
 ],
 "speaks": {
  "akl": "Aklanon",
  "akl+en": "Aklanon, explained in English",
  "akl+tl": "Aklanon and Filipino",
  "en": "English",
  "tl": "Filipino",
  "hil": "Hiligaynon"
 },
 "lookup": {
  "label": "Glosbe (unchecked)",
  "url": "https://glosbe.com/akl/en/"
 },
 "intro": "Little Aklanon is online, and Kalibo media mix it with Filipino and English. Each card says which language you will hear.",
 "summary": "No captioning or translation tool handles Aklanon yet: not YouTube's automatic captions, not the live-caption tools of phones and computers, and not Google Translate, whose nearest language is Hiligaynon (added in 2024). Hiligaynon output for Aklanon speech is a rough guess, and it is the source of the look-alike mistakes this app warns about.",
 "groups": [
  {
   "id": "w-learn",
   "tab": "watch",
   "title": "Short lessons on YouTube",
   "note": "Words and phrases explained in English or Tagalog by Aklanon speakers. Made by individuals, not teachers of the app: check a word in the dictionary before you use it with a patient."
  },
  {
   "id": "w-film",
   "tab": "watch",
   "title": "Film in Aklanon",
   "note": "Long natural speech in a story you already know."
  },
  {
   "id": "l-radio",
   "tab": "listen",
   "title": "Kalibo radio",
   "note": "News and call-in programmes. Expect Aklanon mixed with Filipino and English, at full speed."
  },
  {
   "id": "l-audio",
   "tab": "listen",
   "title": "Recordings",
   "note": "Short recorded talks and stories in Aklanon that you can download and replay."
  },
  {
   "id": "r-reference",
   "tab": "read",
   "title": "Courses, grammars and dictionaries",
   "note": "The sources this app is built on, and other places to look a word up."
  },
  {
   "id": "r-kids",
   "tab": "read",
   "title": "Children's readers in Akeanon",
   "note": "Short school stories and primers written for Aklan's mother-tongue classes: simple sentences, standard spelling, and the easiest real Aklanon text there is."
  },
  {
   "id": "r-read",
   "tab": "read",
   "title": "Things to read",
   "note": "Aklanon writing: scripture, poems, idioms."
  },
  {
   "id": "r-news",
   "tab": "read",
   "title": "Aklan news",
   "note": "Regional news, mostly in English: useful for knowing the place and its health problems, not for language."
  }
 ],
 "sources": [
  {
   "id": "im-001",
   "g": "w-learn",
   "kind": "youtube",
   "title": "Learn Aklanon words and phrases (Elle Bee Jae)",
   "url": "https://www.youtube.com/watch?v=cYh2y8ye7t0",
   "lv": [
    "Starter",
    "Learner"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "A single video of everyday Aklanon words and phrases with their English meanings.",
   "tip": "Pause after each phrase and say it aloud before the speaker does.",
   "yt": {
    "v": "cYh2y8ye7t0"
   }
  },
  {
   "id": "im-002",
   "g": "w-learn",
   "kind": "youtube",
   "title": "15 basic Aklanon words and the Tagalog (Roger Smith)",
   "url": "https://www.youtube.com/watch?v=qx5Bb2xCUZg",
   "lv": [
    "Starter"
   ],
   "speaks": "akl+tl",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "Fifteen everyday Aklanon words set beside their Tagalog equivalents.",
   "tip": "Made for a Tagalog speaker like you: note which words look Tagalog but mean something else.",
   "yt": {
    "v": "qx5Bb2xCUZg"
   }
  },
  {
   "id": "im-003",
   "g": "w-learn",
   "kind": "youtube",
   "title": "Aklanon numbers (Kwan Sinc Stories)",
   "url": "https://www.youtube.com/watch?v=OG4Kk54LjTo",
   "lv": [
    "Starter"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "Counting in Aklanon.",
   "tip": "Then do the app's Numbers, dates and time drill; you need numbers for ages, doses and dates.",
   "yt": {
    "v": "OG4Kk54LjTo"
   }
  },
  {
   "id": "im-004",
   "g": "w-learn",
   "kind": "youtube",
   "title": "Aklanon words (Teacher Rowie), part 1",
   "url": "https://www.youtube.com/watch?v=AR9fZeJoPVY",
   "lv": [
    "Starter"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "A first list of Aklanon words from a teacher.",
   "tip": "Write down three words a day and look each one up in the app dictionary.",
   "yt": {
    "v": "AR9fZeJoPVY"
   }
  },
  {
   "id": "im-005",
   "g": "w-learn",
   "kind": "youtube",
   "title": "Aklanon language tutorial (Lukecal Vlog)",
   "url": "https://www.youtube.com/watch?v=aIFhLTpk6yU",
   "lv": [
    "Starter"
   ],
   "speaks": "akl+tl",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "A vlogger's light introduction to Aklanon words and how they sound.",
   "tip": "Listen for the Aklanon e sound in words like baeay and tueog; it is the hardest sound for a Tagalog speaker.",
   "yt": {
    "v": "aIFhLTpk6yU"
   }
  },
  {
   "id": "im-006",
   "g": "w-learn",
   "kind": "youtube",
   "title": "AkeanonTV: Aklanon words tutorial no. 2",
   "url": "https://www.youtube.com/watch?v=bkBbnWaCFYA",
   "lv": [
    "Starter",
    "Learner"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "A short word lesson from AkeanonTV, a channel of Aklanon content.",
   "tip": "If you like it, open the channel for more of its word lessons.",
   "yt": {
    "v": "bkBbnWaCFYA"
   }
  },
  {
   "id": "im-007",
   "g": "w-learn",
   "kind": "youtube",
   "title": "AkeanonTV: Learn Aklanon words, part 3",
   "url": "https://www.youtube.com/watch?v=aq8ASN1S3U8",
   "lv": [
    "Starter",
    "Learner"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "More everyday words from the same channel.",
   "tip": "Watch once, then again at 0.75 speed (gear, Playback speed).",
   "yt": {
    "v": "aq8ASN1S3U8"
   }
  },
  {
   "id": "im-008",
   "g": "w-film",
   "kind": "video",
   "title": "The JESUS film in Aklanon",
   "url": "https://www.jesusfilm.org/watch/jesus/aklanon",
   "lv": [
    "Learner",
    "Native"
   ],
   "speaks": "akl",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "A two-hour film dubbed in Aklanon, free to watch online, in chapters.",
   "tip": "Because you know the story, you can follow natural Aklanon; watch one short chapter at a time."
  },
  {
   "id": "im-009",
   "g": "l-radio",
   "kind": "radio",
   "title": "Bombo Radyo Kalibo, DYIN 1107 AM",
   "url": "https://streema.com/radios/DYIN",
   "lv": [
    "Native"
   ],
   "speaks": "akl+tl",
   "cc": "",
   "geo": "Web stream through Streema",
   "cost": "free",
   "en": "Kalibo news and talk station. Listed as Aklanon and Filipino; news writing is often in Filipino or Taglish.",
   "tip": "Call-in and interview segments carry the most everyday Aklanon. Start with five minutes."
  },
  {
   "id": "im-010",
   "g": "l-radio",
   "kind": "radio",
   "title": "Energy FM 107.7 Kalibo (DYUB)",
   "url": "https://en.wikipedia.org/wiki/DYUB",
   "lv": [
    "Native"
   ],
   "speaks": "akl+tl",
   "cc": "",
   "geo": "On FM in Aklan; no web stream confirmed",
   "cost": "free",
   "en": "Kalibo FM station with music, news and talk, listed as Aklanon and Filipino. The link is its encyclopedia page.",
   "tip": "Tune in on an FM radio when you are in Kalibo; no web stream was confirmed."
  },
  {
   "id": "im-011",
   "g": "l-radio",
   "kind": "radio",
   "title": "Radyo Todo Aklan 88.5 FM (DYCF)",
   "url": "https://en.wikipedia.org/wiki/DYCF",
   "lv": [
    "Native"
   ],
   "speaks": "akl+tl",
   "cc": "",
   "geo": "On FM in northwest Aklan; no web stream confirmed",
   "cost": "free",
   "en": "Aklan station based in Malay, serving Boracay and nearby towns; listed as Aklanon and Filipino. The link is its encyclopedia page.",
   "tip": "The Malay area speaks a variety close to Malaynon; compare it with what you hear in Kalibo."
  },
  {
   "id": "im-012",
   "g": "l-audio",
   "kind": "podcast",
   "title": "Global Recordings Network: Aklanon audio",
   "url": "https://globalrecordings.net/en/language/akl",
   "lv": [
    "Learner",
    "Native"
   ],
   "speaks": "akl",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "Short Aklanon audio talks and Bible stories, free to stream or download as MP3.",
   "tip": "Download one recording and replay it on your commute until you can repeat whole sentences."
  },
  {
   "id": "im-013",
   "g": "r-reference",
   "kind": "site",
   "title": "Peace Corps Aklanon course (FSI Language Courses)",
   "url": "https://www.fsi-language-courses.org/aklanon/courses/peace-corps-aklanon-language-course",
   "lv": [
    "Starter",
    "Learner"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "Free page for the 1960s Peace Corps Aklanon materials, with download links to the grammar and dictionary.",
   "tip": "This is the same Zorc material the app's lessons are drawn from, so use it to read a lesson's source in full."
  },
  {
   "id": "im-014",
   "g": "r-reference",
   "kind": "reader",
   "title": "Aklanon dictionary (Salas Reyes, Prado and Zorc 1969)",
   "url": "https://files.eric.ed.gov/fulltext/ED145704.pdf",
   "lv": [
    "Learner",
    "Native"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "Large PDF",
   "cost": "free",
   "en": "The Aklanon-English dictionary of root words and their derived forms, from Kalibo. Every SR page number in the app refers to it.",
   "tip": "Look up the root, not the whole word: nagahawag is under hawag. A large PDF (about 25 MB)."
  },
  {
   "id": "im-015",
   "g": "r-reference",
   "kind": "reader",
   "title": "Aklanon grammar (de la Cruz and Zorc 1968)",
   "url": "https://files.eric.ed.gov/fulltext/ED145705.pdf",
   "lv": [
    "Learner",
    "Native"
   ],
   "speaks": "en",
   "cc": "",
   "geo": "Large PDF",
   "cost": "free",
   "en": "The descriptive grammar of Aklanon in English: sounds, affixes, focus and sentence patterns. Every Z page number in the app refers to it.",
   "tip": "Read the chapter behind a lesson you have just finished; the page number is in the lesson."
  },
  {
   "id": "im-016",
   "g": "r-reference",
   "kind": "site",
   "title": "Glosbe Aklanon-English dictionary",
   "url": "https://glosbe.com/akl/en",
   "lv": [
    "Starter",
    "Learner"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "Crowd-built dictionary with example sentences. Bigger than the app's, but unchecked.",
   "tip": "Use it for leads only; Hiligaynon words often turn up as Aklanon there."
  },
  {
   "id": "im-017",
   "g": "r-reference",
   "kind": "site",
   "title": "Omniglot: Aklan (Inakeanon)",
   "url": "https://www.omniglot.com/writing/aklan.htm",
   "lv": [
    "Starter"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "A short page on the language, its alphabet and pronunciation, with a sample text.",
   "tip": "Good for the sound system on day one."
  },
  {
   "id": "im-018",
   "g": "r-reference",
   "kind": "site",
   "title": "Wikipedia: Aklanon language",
   "url": "https://en.wikipedia.org/wiki/Aklanon_language",
   "lv": [
    "Starter"
   ],
   "speaks": "en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "Where Aklanon is spoken, its sounds, and how it relates to Malaynon, Kinaray-a and Hiligaynon.",
   "tip": "Read the part on relatives: it explains why Hiligaynon only partly helps."
  },
  {
   "id": "im-019",
   "g": "r-reference",
   "kind": "site",
   "title": "How to speak Aklanon the easy way (Melchor Cichon)",
   "url": "https://howtospeakaklanon.blogspot.com/",
   "lv": [
    "Starter",
    "Learner"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "A native speaker's blog of phrase lists, words with several meanings and pronunciation notes. Not updated since 2022.",
   "tip": "Start with the phrases post and check each line in the app dictionary."
  },
  {
   "id": "im-020",
   "g": "r-reference",
   "kind": "site",
   "title": "Wiktionary: Aklanon words",
   "url": "https://en.wiktionary.org/wiki/Category:Aklanon_lemmas",
   "lv": [
    "Learner"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "A small set of Aklanon dictionary entries.",
   "tip": "For spot checks only; it is much smaller than the 1969 dictionary."
  },
  {
   "id": "im-021",
   "g": "r-read",
   "kind": "reader",
   "title": "Inakeanon Bible (2023), on find.bible",
   "url": "https://find.bible/bibles/AKLWYI/",
   "lv": [
    "Learner",
    "Native"
   ],
   "speaks": "akl",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "Listing for the 2023 Aklanon Bible translation, with links to the sites that host the text.",
   "tip": "Read a passage you know well in Tagalog or English, then the same passage in Aklanon."
  },
  {
   "id": "im-022",
   "g": "r-read",
   "kind": "site",
   "title": "Aklanon Literature Archive (Melchor Cichon)",
   "url": "https://aklanonlitarchive.blogspot.com/",
   "lv": [
    "Learner",
    "Native"
   ],
   "speaks": "akl+en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "Aklanon poems, stories and a list of idioms explained in English or Tagalog. Mostly from before 2021.",
   "tip": "Read the idioms post: patients describe feelings in idioms more than in clinical words."
  },
  {
   "id": "im-023",
   "g": "r-news",
   "kind": "news",
   "title": "Panay News",
   "url": "https://panaynews.net/",
   "lv": [
    "Starter",
    "Learner"
   ],
   "speaks": "en",
   "cc": "",
   "geo": "",
   "cost": "free",
   "en": "Western Visayas news, mostly in English, with occasional Aklan stories.",
   "tip": "Search the site for Aklan or Kalibo to learn the place names and the health stories in the news."
  },
  {
   "id": "im-024",
   "cc": "",
   "geo": "PDF",
   "cost": "free",
   "g": "r-kids",
   "kind": "reader",
   "title": "Kuwentong Supling: Filipino and Akeanon (NCCA, 2025)",
   "url": "https://philippineculturaleducation.com.ph/pcep/wp-content/uploads/2026/06/ks-akeanon-01-home.pdf",
   "lv": [
    "Learner",
    "Learner"
   ],
   "speaks": "akl+tl",
   "en": "Children's stories in Akeanon with Filipino versions, edited for the National Commission for Culture and the Arts.",
   "tip": "Read the Filipino first, then the Akeanon: the side-by-side text shows you exactly where the two languages differ."
  },
  {
   "id": "im-025",
   "cc": "",
   "geo": "DepEd portal; may ask you to register free to download",
   "cost": "free",
   "g": "r-kids",
   "kind": "reader",
   "title": "Akeanon storybook for Kindergarten and Grade 1 (DepEd)",
   "url": "https://lrmds.deped.gov.ph/detail/2902",
   "lv": [
    "Learner",
    "Learner"
   ],
   "speaks": "akl",
   "en": "A DepEd storybook in Akeanon about everyday situations, written for the youngest readers.",
   "tip": "Read it aloud; children's books repeat the same patterns, which is exactly what you need."
  },
  {
   "id": "im-026",
   "cc": "",
   "geo": "DepEd portal; may ask you to register free to download",
   "cost": "free",
   "g": "r-kids",
   "kind": "reader",
   "title": "Mabasa Eon Kita: teaching reading in Akeanon (DepEd)",
   "url": "https://lrmds.deped.gov.ph/detail/17605",
   "lv": [
    "Learner",
    "Native"
   ],
   "speaks": "akl",
   "en": "DepEd's Grade 1 teacher's book for reading in Akeanon, with texts and exercises.",
   "tip": "Skim the reading texts and word lists; skip the teaching notes."
  },
  {
   "id": "im-027",
   "cc": "",
   "geo": "DepEd portal; may ask you to register free to download",
   "cost": "free",
   "g": "r-kids",
   "kind": "reader",
   "title": "Eain-eain nga Ueobrahon sa Pagbasa (DepEd)",
   "url": "https://lrmds.deped.gov.ph/detail/17495",
   "lv": [
    "Learner",
    "Learner"
   ],
   "speaks": "akl",
   "en": "Grade 1 reading exercises in Akeanon from DepEd: short passages with questions.",
   "tip": "Answer the questions yourself, in Aklanon, before checking the text again."
  },
  {
   "id": "im-028",
   "cc": "",
   "geo": "DepEd portal; e-book file",
   "cost": "free",
   "g": "r-kids",
   "kind": "reader",
   "title": "Literacy Primer, Akeanon: lesson 7, the letter M (DepEd)",
   "url": "https://lrmds.deped.gov.ph/detail/22959",
   "lv": [
    "Starter",
    "Learner"
   ],
   "speaks": "akl",
   "en": "An interactive e-book primer in Akeanon, one letter per lesson, with simple words and sentences.",
   "tip": "Good for spelling: see how Aklanon writes its sounds, including the e between vowels."
  },
  {
   "id": "im-029",
   "cc": "",
   "geo": "",
   "cost": "free",
   "g": "r-reference",
   "kind": "site",
   "title": "Wikijunior: Aklanon",
   "url": "https://en.wikibooks.org/wiki/Wikijunior:Languages/Aklanon",
   "lv": [
    "Starter",
    "Starter"
   ],
   "speaks": "en",
   "en": "A short children's-encyclopedia page on Aklanon: where it is spoken, its history and its alphabet.",
   "tip": "A two-minute read before your first lesson video."
  }
 ],
 "captions": [
  {
   "id": "cap-youtube-app",
   "title": "YouTube app: captions, if the video has them",
   "device": "YouTube app (iPhone, iPad, Android)",
   "steps": [
    "Tap the playing video once so the controls show.",
    "Tap CC to switch captions on. No CC button means the video has no captions.",
    "Some Aklanon lesson videos have the words written on screen instead; pause on them.",
    "If the uploader added captions in another language, open the More menu, tap Captions, and choose Auto-translate, then English."
   ],
   "note": "YouTube makes automatic captions only for some languages, and Aklanon is not one, so most Aklanon videos have no CC.",
   "link": {
    "label": "YouTube Help: Manage subtitle settings",
    "url": "https://support.google.com/youtube/answer/100078?hl=en"
   }
  },
  {
   "id": "cap-slow",
   "title": "Slow the video down",
   "device": "YouTube app or youtube.com",
   "steps": [
    "Tap the video once, then Settings (the gear).",
    "Tap Playback speed and choose 0.75.",
    "Replay a short stretch until you can repeat it aloud, then go back to normal speed."
   ],
   "note": "Slowing down is the most useful tool for a language without captions. The app's own Play here player has the same gear menu.",
   "link": {
    "label": "YouTube Help: Speed up or slow down videos",
    "url": "https://support.google.com/youtube/answer/7509567"
   }
  },
  {
   "id": "cap-lookup",
   "title": "Look up a word you heard",
   "device": "This page",
   "steps": [
    "Type the word as it sounds into Look up a word at the top of this page.",
    "Aklanon writes the velar sound as e between vowels: try baeay, not balay.",
    "No result? Take the affixes off (nag-, naga-, gin-, -an, -on) and search the root.",
    "Still nothing? Try the Glosbe button, but treat its answer as a lead: check it in the 1969 dictionary (Read tab)."
   ],
   "note": "The app's dictionary is checked against the 1969 dictionary; Glosbe is not.",
   "link": {
    "label": "Glosbe Aklanon-English dictionary",
    "url": "https://glosbe.com/akl/en"
   }
  },
  {
   "id": "cap-translate",
   "title": "Google Translate: why not",
   "device": "Any phone",
   "steps": [
    "Google Translate has Filipino and, since 2024, Hiligaynon, but not Aklanon.",
    "If you try Hiligaynon on Aklanon speech, expect wrong words where the two differ (balay for baeay, kapoy for gaoy).",
    "Use it only to get the gist of a radio item, never for a patient's words."
   ],
   "note": "Ask the patient or a family member to say it another way: it is faster and safer than any tool.",
   "link": {
    "label": "Google Translate Help: More than 100 new languages",
    "url": "https://support.google.com/translate/answer/15139004"
   }
  }
 ],
 "tips": [
  {
   "lv": "Starter",
   "text": "Five minutes a day of a short lesson video is enough. You are training your ear for the e sound and the glottal stop, not trying to understand everything."
  },
  {
   "lv": "Learner",
   "text": "Download one recording and replay it until you can say whole sentences. Read a Bible passage you already know in Tagalog, then in Aklanon."
  },
  {
   "lv": "Native",
   "text": "Listen to Kalibo radio call-in segments: that is how your patients will speak. Note how often they switch to Filipino, and which Aklanon words survive the switch."
  }
 ],
 "guide": {
  "intro": "Two tools for listening to real Kalibo speech: a quick way to tell Aklanon from the Hiligaynon and Filipino mixed into it, and word lists to tick off as you hear them.",
  "contrastNote": "If you hear the words in the first column, it is Aklanon. The Hiligaynon column comes from the app's dictionary notes (the 1969 dictionary marks several of these as Hiligaynon) and common usage; none of it has been checked by a native speaker.",
  "contrast": [
   [
    "ro",
    "ang",
    "ang",
    "the (topic marker)"
   ],
   [
    "it",
    "sang",
    "ng",
    "of; a (object marker)"
   ],
   [
    "imaw",
    "siya",
    "siya",
    "he, she"
   ],
   [
    "sanda",
    "sila",
    "sila",
    "they"
   ],
   [
    "owa",
    "wala",
    "wala",
    "none; did not"
   ],
   [
    "eon",
    "na",
    "na",
    "already; now"
   ],
   [
    "makaron",
    "subong",
    "ngayon",
    "now; today"
   ],
   [
    "kato anay",
    "sang una",
    "noon",
    "before, long ago"
   ],
   [
    "baeay",
    "balay",
    "bahay",
    "house (Aklanon e sound)"
   ],
   [
    "gaoy",
    "kapoy",
    "pagod",
    "tired"
   ],
   [
    "tangis",
    "hibi",
    "iyak",
    "cry"
   ],
   [
    "abo",
    "madamo",
    "marami",
    "many, much"
   ],
   [
    "bahoe",
    "dako",
    "malaki",
    "big"
   ],
   [
    "sangkiri",
    "diutay",
    "kaunti",
    "a little"
   ],
   [
    "usoy",
    "pangita",
    "hanap",
    "look for"
   ]
  ],
  "listenNote": "Tap the circle when you hear a word in real speech. Each word opens its dictionary entry. Start with the first list; the small words come up in every sentence.",
  "listen": [
   {
    "title": "Small words in every sentence",
    "lv": "Starter",
    "words": [
     "huo",
     "owa",
     "indi",
     "ro",
     "it",
     "sa",
     "eon",
     "gid",
     "man",
     "kon",
     "ag",
     "pero"
    ]
   },
   {
    "title": "People and time",
    "lv": "Starter",
    "words": [
     "ako",
     "kamo",
     "imaw",
     "sanda",
     "tawo",
     "pamilya",
     "unga",
     "makaron",
     "adlaw",
     "aga",
     "udto",
     "hapon",
     "gabii"
    ]
   },
   {
    "title": "On the radio",
    "lv": "Learner",
    "note": "News items and call-ins: listen for these on Bombo Radyo Kalibo.",
    "words": [
     "balita",
     "pulis",
     "bagyo",
     "kwarta",
     "obra",
     "eskwelahan",
     "simbahan",
     "ospital",
     "doktor",
     "isaea",
     "daywa",
     "tatlo"
    ]
   },
   {
    "title": "What patients say",
    "lv": "Learner",
    "note": "The words behind most complaints in the clinic.",
    "words": [
     "masakit",
     "ueo",
     "tueog",
     "kaon",
     "inom",
     "bueong",
     "eagnat",
     "gaoy",
     "tangis",
     "kabalaka",
     "hawag",
     "matuod"
    ]
   },
   {
    "title": "Particles that carry the meaning",
    "lv": "Native",
    "note": "Small, fast and easy to miss; they change the tone of the whole sentence.",
    "words": [
     "kuno",
     "abi",
     "ngani",
     "hay",
     "anay",
     "siguro",
     "man",
     "gid"
    ]
   }
  ]
 }
};
