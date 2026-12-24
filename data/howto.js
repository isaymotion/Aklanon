/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'magistorya.',
  /* Opening a phrase section ticks it as done. A tour must not earn that tick, so put the list back afterwards. */
  before: function () { return JSON.stringify(App.state.done.sections || {}); },
  after: function (s) { App.state.done.sections = JSON.parse(s); App.save(); },
  quick: ['around', 'interview', 'learn', 'display', 'backup'],
  topics: [
    {
      id: 'interview', title: 'Find the words for an interview', summary: 'Phrases by topic, with a rough sound guide',
      body: [
        { steps: ['Tap **Psychiatry**.', 'Open a topic, such as depressed mood, hallucinations or suicide risk.', 'Read the Aklanon under each English line.', 'Tap the **speaker** for a rough idea of the sound.'] },
        'Phrases are shown in a respectful form (**kamo**) and an everyday form (**ikaw**). You can choose which one comes first in **Settings**, under Register.',
        'To practise from memory, tap **Recall**. It hides the Aklanon until you tap.',
        { note: 'This is a draft. No native Akeanon speaker has reviewed the Aklanon yet, so do not rely on any line with a patient until it has been checked.' },
        'No phone or computer has an Aklanon voice. The app uses a Filipino voice if your device has one, and it gets some sounds wrong, such as the Aklanon **e**.'
      ],
      tour: [
        { quick: true, at: '#/psych', target: 'main a[href="#/psych/s/opening"]', title: 'Pick an interview topic', text: 'Phrases are grouped the way you interview: opening, history, mood, psychosis, risk and more.' },
        { quick: true, at: '#/psych/s/opening', target: '#ph0 [data-flag]', title: 'Draft wording', text: 'No native speaker has reviewed these lines yet. Tap the flag on any line that looks doubtful, so it can be checked later.' },
        { at: '#/psych/s/opening', target: '#ph0 [data-say]', title: 'A rough sound guide', text: 'There is no Aklanon voice, so this uses a Filipino one if your device has it.' },
        { at: '#/psych/s/opening', target: '#ph0 [data-addcard]', title: 'Save it for later', text: 'The plus button adds a phrase to your flashcards.' },
        { at: '#/psych/s/opening', target: '[data-m="recall"]', title: 'Test yourself', text: 'Recall hides the Aklanon. Say it aloud from the English, then tap to check.' }
      ]
    },
    {
      id: 'learn', title: 'Learn Aklanon from Tagalog', summary: 'Lessons, dictionary and drills',
      body: [
        'The lessons are written for someone who already speaks Tagalog. Each one shows what is the same and what changes, then ends with a quiz.',
        'Home shows your **next lesson**. **Practice** has short drills, and **Daily mix** gives you about ten mixed questions.',
        'The **Dictionary** works both ways, from Aklanon or from English. A small **TL:** line gives the Tagalog word when there is one.'
      ],
      tour: [
        { quick: true, home: true, target: 'main .resume', title: 'Your next lesson', text: 'Lessons are short and go in order. Home always shows the next one.' },
        { at: '#/practice', target: 'main a[href="#/daily"]', title: 'Five spare minutes?', text: 'Daily mix gives you about ten questions from different drills.' },
        { at: '#/dict', target: '#dq', title: 'Look up a word', text: 'Type in Aklanon or English.' }
      ]
    },
    {
      id: 'replies', title: 'Practise the patient’s replies', summary: 'Point board and listening drill',
      body: [
        'Tap **Psychiatry**, then **Point board and listening**.',
        'The **Point board** shows short replies in large tiles. Turn the phone around so the other person can tap one, and you read the English. Nothing they tap is saved.',
        'The **Listening drill** plays a reply and asks you to pick its meaning.',
        { note: 'These replies are drafts too. Use the point board to rehearse until a native speaker has checked it.' }
      ],
      tour: [
        { at: '#/psych?tab=bedside', target: 'main a[href="#/psych/point"]', title: 'Point board', text: 'Rehearse the short replies a patient could tap.' },
        { at: '#/psych?tab=bedside', target: 'main a[href="#/psych/listen"]', title: 'Listening drill', text: 'Hear a reply, then choose its meaning.' }
      ]
    },
    {
      id: 'cards', title: 'Remember it with flashcards', summary: 'Cards come back when you need them',
      body: [
        'Tap **Cards** and choose a deck. Cards you know come back less often, and cards you miss come back sooner.',
        '**All due reviews** gathers what is ready today, including phrases you added with the plus button. Wrong answers anywhere in the app go to **My mistakes**.'
      ],
      tour: [
        { at: '#/flash', target: 'main a[href="#/flash/psych"]', title: 'Practise with cards', text: 'There is a deck for each interview topic too. Cards you miss come back sooner.' }
      ]
    },
    {
      id: 'review', title: 'Collect lines to be checked', summary: 'Flag them, then copy the list for a native speaker',
      body: [
        { steps: ['Tap the **flag** beside any phrase or reply that looks doubtful. You can add a short comment.', 'Open **For review** in the menu to see your flagged lines by section.', 'Tap **Copy all** and paste the list into a message to a native Akeanon speaker.'] },
        '**Clear** empties the list, so copy it first.'
      ],
      tour: [{ at: '#/review', target: 'main h1', title: 'For review', text: 'Every line you flag is listed on this page, ready to copy and send.' }]
    }
  ]
};
