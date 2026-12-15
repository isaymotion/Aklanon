/* Likely patient replies for the point board (#/psych/point) and the listening drill (#/psych/listen).
   DRAFT: not yet reviewed by a native Akeanon speaker. Plain conversational Aklanon as Kalibo patients speak it,
   with the Hiligaynon and Tagalog words that commonly slip in.
   common: groups of general replies shown on every point board. sections: replies specific to each PSYCH_SECTIONS id.
   Each item: [aklanon, english, clinicalNote?, spoken?]  clinicalNote = short (<= 14 words) what it signals clinically;
   spoken = what to speak when the tile text itself is not Aklanon (optional). */
window.PSYCH_ANSWERS = {
  common: [
    { id: 'yesno', title: 'Yes / no', items: [
      ['Huo.', 'Yes.'],
      ['Indi.', 'No.'],
      ['Owa.', 'None. / It didn\'t happen.'],
      ['Siguro.', 'Maybe.'],
      ['Kon amat.', 'Sometimes.'],
      ['Indi ko maman-an.', 'I don\'t know.'],
      ['Indi ko gusto magsabat.', 'I don\'t want to answer.', 'Refusal; note the topic and revisit gently later.'],
      ['Kato anay huo, makaron owa eon.', 'It used to be, but not anymore.'],
      ['Indi ako sigurado.', 'I\'m not sure.']
    ] },
    { id: 'freq', title: 'How often', items: [
      ['Adlaw-adlaw.', 'Every day.'],
      ['Haeos adlaw-adlaw.', 'Almost every day.'],
      ['Pila ka bisis sa isaea ka semana.', 'A few times a week.'],
      ['Sambisis lang sa isaea ka semana.', 'Only once a week.'],
      ['Kon amat lang.', 'Only once in a while.'],
      ['Paeangta lang.', 'Rarely.'],
      ['Pila ka bisis sa isaea ka adlaw.', 'Several times a day.'],
      ['Owa pa gid matabo.', 'It has never happened.']
    ] },
    { id: 'when', title: 'Since when', items: [
      ['Kahapon pa.', 'Since yesterday.'],
      ['Isaea ka semana eon.', 'A week now.'],
      ['Daywa ka semana eon.', 'Two weeks now.'],
      ['Isaea ka buean eon.', 'A month now.'],
      ['Pila eon ka buean.', 'Several months now.'],
      ['Isaea ka dag-on eon.', 'A year now.'],
      ['Mabuhay eon gid.', 'A very long time now.'],
      ['Indi ko madumduman kon kan-o.', 'I can\'t remember when.']
    ] },
    { id: 'howmuch', title: 'How much', items: [
      ['Sangkurot lang.', 'Just a little.'],
      ['Katamtaman.', 'Moderate.'],
      ['Abo.', 'A lot.'],
      ['Grabe gid.', 'Very severe.'],
      ['Owa gid.', 'Not at all.'],
      ['Indi ko kaya.', 'I can\'t bear it.', 'Distress; check safety and coping.']
    ] },
    { id: 'feel', title: 'How I feel', items: [
      ['Okay lang ako.', 'I\'m okay.'],
      ['Masubo ako.', 'I\'m sad.'],
      ['Nahadlok ako.', 'I\'m afraid.'],
      ['Naakig ako.', 'I\'m angry.'],
      ['Gaoy gid ako.', 'I\'m very tired.'],
      ['Nagahawag ako.', 'I\'m worried.'],
      ['Nahuhuya ako.', 'I\'m ashamed.', 'Huya (hiya); attenuate shame before probing.'],
      ['Owa ako it pamatyag.', 'I feel nothing.', 'Possible anhedonia or numbing.'],
      ['Mingaw ako.', 'I feel lonely. / I miss someone.']
    ] },
    { id: 'help', title: 'I need…', items: [
      ['Gusto ko it tubi.', 'I want some water.'],
      ['Gusto ko magpahuway.', 'I want to rest.'],
      ['Gusto ko mag-ihi.', 'I need the toilet.'],
      ['Gusto ko magtawag sa pamilya ko.', 'I want to call my family.'],
      ['Gusto ko it bueong.', 'I want medicine.'],
      ['Masakit ro ueo ko.', 'My head hurts.'],
      ['Gusto ko eon mag-uli.', 'I want to go home now.'],
      ['Hueat anay.', 'Wait a moment.']
    ] }
  ],
  sections: {
    opening: [
      ['Mayad man.', 'I\'m fine.'],
      ['Indi ako mayad.', 'I\'m not well.'],
      ['Gindaea ako it pamilya ko riya.', 'My family brought me here.', 'Possible limited insight; ask what the family noticed.'],
      ['Okay lang nga mag-Inakeanon kita.', 'It\'s fine to speak Aklanon.'],
      ['Mas gusto ko it Tagalog.', 'I prefer Tagalog.'],
      ['Indi ko kamo maintindihan.', 'I don\'t understand you.'],
      ['Ro asawa ko ro kaibahan ko.', 'My spouse is with me.'],
      ['Owa ako it problema.', 'I have no problem.', 'Denial of illness; explore gently through the family\'s concern.']
    ],
    hpi: [
      ['Nag-umpisa kato pagkapatay it tatay ko.', 'It started when my father died.', 'Grief or loss as precipitant.'],
      ['Hinali lang.', 'It was sudden.'],
      ['Amat-amat lang.', 'It came slowly.'],
      ['Nagagrabe.', 'It is getting worse.'],
      ['Pareho lang.', 'It\'s the same.'],
      ['Natabo eon raya kato anay.', 'This has happened before.', 'Ask about previous episodes and treatment.'],
      ['Nagpa-albularyo kami anay.', 'We went to a folk healer first.'],
      ['Owa ako it ginainom nga bueong.', 'I\'m not taking any medicine.'],
      ['Indi eon ako makatrabaho.', 'I can\'t work anymore.', 'Functional impairment.']
    ],
    depression: [
      ['Permi ako masubo.', 'I\'m always sad.'],
      ['Owa eon ako it gana sa tanan.', 'I have no interest in anything anymore.', 'Anhedonia.'],
      ['Indi ako makatueog.', 'I can\'t sleep.'],
      ['Nagabugtaw ako it temprano ag indi eon makatueog.', 'I wake early and can\'t go back to sleep.', 'Early morning awakening.'],
      ['Owa ako it gana magkaon.', 'I have no appetite.'],
      ['Nagniwang ako.', 'I lost weight.'],
      ['Gagaoy ako permi.', 'I\'m tired all the time.'],
      ['Indi ako makapanumdum.', 'I can\'t concentrate.'],
      ['Maawat lang ako sa pamilya ko.', 'I\'m just a burden to my family.', 'Worthlessness; screen suicide risk now.'],
      ['Owa eon it pageaom.', 'There is no hope anymore.', 'Hopelessness; screen suicide risk now.'],
      ['Permi ako nagatangis.', 'I cry all the time.']
    ],
    suicide: [
      ['Owa ako it amo raya nga isip.', 'I have no such thoughts.'],
      ['Kon amat nagaisip ako nga mas mayad pa nga mapatay.', 'Sometimes I think it would be better to be dead.', 'Passive ideation; explore plan, intent, means.'],
      ['Gusto ko eon lang matueog ag indi eon magbugtaw.', 'I just want to sleep and not wake up.', 'Passive death wish.'],
      ['Nagaisip ako nga tapuson ro kabuhi ko.', 'I think about ending my life.', 'Active ideation; assess plan and means now.'],
      ['May plano ako.', 'I have a plan.', 'High risk; ask how, when, access to means.'],
      ['Owa ako it plano.', 'I have no plan.'],
      ['Nagtinguha ako kato anay.', 'I tried before.', 'Past attempt; strongest predictor. Get details.'],
      ['Tungod sa mga unga ko, indi ko mahimo.', 'Because of my children, I couldn\'t do it.', 'Protective factor.'],
      ['Nahadlok ako sa Makaako.', 'I\'m afraid of God.', 'Protective factor (faith).'],
      ['Indi ko gusto mag-istorya riya.', 'I don\'t want to talk about this.', 'Do not drop it; return via a nurse who speaks Aklanon.']
    ],
    psychosis: [
      ['May nababatian ako nga boses.', 'I hear voices.'],
      ['Ginahambaean ako it boses nga owa ako it pueos.', 'The voices tell me I\'m worthless.', 'Derogatory voices; mood-congruent? screen depression.'],
      ['Ginasugo ako nga sakitan ro kaugalingon ko.', 'They tell me to hurt myself.', 'Command hallucination; safety first.'],
      ['May nakikita ako nga itom nga tawo.', 'I see a dark figure.'],
      ['May gusto magsakit kakon.', 'Someone wants to harm me.', 'Persecutory content.'],
      ['Ginaistoryahan ako it mga tawo.', 'People are talking about me.', 'Ideas of reference.'],
      ['Nabarang ako.', 'I\'ve been bewitched.', 'Culturally shared or delusional? Ask the family.'],
      ['May aswang sa baeay namon.', 'There is an aswang in our house.', 'Folk belief vs delusion; check conviction and family view.'],
      ['Owa nagapati ro pamilya ko.', 'My family doesn\'t believe me.'],
      ['Sigurado gid ako.', 'I\'m completely sure.', 'Fixed conviction.']
    ],
    mania: [
      ['Masadya gid ako makaron. Owa ako it problema.', 'I\'m really happy now. I have no problem.', 'Euphoria with denial of illness; get collateral.'],
      ['Owa ako gagaoy bisan owa ako it tueog.', 'I\'m not tired even without sleep.', 'Decreased need for sleep: core manic symptom.'],
      ['Tatlo ka oras lang ro tueog ko, pero makusog ako.', 'I sleep only three hours, but I\'m strong.', 'Decreased need for sleep.'],
      ['Madasig ro akon huna-huna. Abo ako it plano.', 'My mind is fast. I have many plans.', 'Racing thoughts; check goal-directed activity.'],
      ['Kuno sobra ako it hambae.', 'They say I talk too much.', 'Talkativeness reported by others.'],
      ['Nag-gasto ako it abo nga kwarta.', 'I spent a lot of money.', 'Indiscretion; ask amount and source.'],
      ['Ginbaligya ko ro amon motor.', 'I sold our motorcycle.', 'Indiscretion with family consequences; confirm with family.'],
      ['May misyon ako halin sa Makaako.', 'I have a mission from God.', 'Grandiosity; test conviction, consider psychosis.'],
      ['Madali ako maakig makaron.', 'I get angry easily now.', 'Irritability; ask about aggression and safety.'],
      ['Bukon ako it buang. Ro pamilya ko ro may problema.', 'I\'m not crazy. My family is the one with the problem.', 'Poor insight; keep rapport, avoid arguing.'],
      ['Natabo eon raya kato anay, pero nag-ayad man.', 'This happened before, but it got better too.', 'Prior episode; ask about treatment and depression between episodes.']
    ],
    anxiety: [
      ['Permi ako ginakueba-an, bisan owa it rason.', 'I\'m always nervous, even without a reason.', 'Free-floating anxiety; screen GAD and panic.'],
      ['Abo ako it ginakabalak-an: kwarta, mga unga, ro akon eawas.', 'I worry about many things: money, the children, my body.', 'Multiple domains; ask duration and control.'],
      ['Indi ko mauntat ro paghuna-huna.', 'I can\'t stop the thinking.', 'Uncontrollable worry; distinguish rumination from obsessions.'],
      ['Gulpi lang madasig ro tagipuso-on ko, daw mapatay ako.', 'Suddenly my heart races, as if I would die.', 'Panic attack; ask duration, triggers, cardiac history.'],
      ['Mabudlay ako magginhawa ag nagakurog ako.', 'I have trouble breathing and I shake.', 'Autonomic symptoms; rule out thyroid, caffeine, asthma.'],
      ['Nahadlok ako maggwa sa baeay.', 'I\'m afraid to leave the house.', 'Agoraphobic avoidance; ask what is feared outside.'],
      ['Indi ako magsakay it jeep kon abo ro tawo.', 'I don\'t ride the jeep when there are many people.', 'Situational avoidance; ask functional impact.'],
      ['Nahuya ako maghambae sa atubangan it abo nga tawo.', 'I\'m embarrassed to speak in front of many people.', 'Social anxiety versus ordinary shyness; ask about impairment.'],
      ['Indi ako makatueog, permi ako nagahuna-huna.', 'I can\'t sleep, I keep thinking.', 'Worry-driven initial insomnia.'],
      ['Masakit ro ueo ag abaga ko tungod sa kabalaka.', 'My head and shoulders hurt because of worry.', 'Somatic tension; common presenting complaint.'],
      ['Nagainom ako it bueong nga binakae sa botika para makatueog.', 'I take medicine bought at the pharmacy to sleep.', 'Get the name; pharmacy benzodiazepine or antihistamine use.']
    ],
    trauma: [
      ['Kato anay, sa bagyo, nawaea ro amon baeay.', 'Long ago, in the typhoon, we lost our house.', 'Disaster trauma; ask about deaths and displacement.'],
      ['Ginbunae ako ku akon bana / asawa.', 'My husband / wife beat me.', 'Current risk first: is it still happening, children at home?'],
      ['May naghimo kakon it maeain kato nga unga pa ako.', 'Someone did something bad to me when I was still a child.', 'Do not press for details; thank, validate, plan a later session.'],
      ['Indi ko gusto maghambae parte raya.', 'I do not want to talk about it.', 'Respect it; note avoidance; return to safety and symptoms.'],
      ['Nagabalik raya sa akon huna-huna bisan indi ko gusto.', 'It comes back to my mind even when I do not want it to.', 'Intrusion; ask frequency and triggers.'],
      ['Permi ako ginatupay.', 'I keep having nightmares.', 'Re-experiencing at night; ask about sleep avoidance and alcohol.'],
      ['Madali ako makigbot, bisan sa gamay nga tunog.', 'I startle easily, even at a small sound.', 'Exaggerated startle; hyperarousal cluster.'],
      ['Pamatyag ko ako ro may saea.', 'I feel it was my fault.', 'Self-blame; correct gently, do not argue.'],
      ['Owa eon ako it pamatyag, daw bukon ako it tawo.', 'I feel nothing any more, as if I were not a person.', 'Numbing and depersonalisation; ask about dissociation.'],
      ['Nagakatabo pa raya makaron.', 'It is still happening now.', 'Active danger: safety plan, VAW desk, admission if needed.'],
      ['Owa ako it maistorya parte raya.', 'I have no one to talk to about it.', 'Isolation; identify one safe person; follow-up soon.']
    ],
    substances: [
      ['Tuba lang, sa hapon, kaimaw it mga abyan.', 'Only tuba, in the afternoon, with friends.', 'Normal pattern in Aklan; still quantify.'],
      ['Adlaw-adlaw ako nagainom.', 'I drink every day.', 'Daily use; ask amount and morning drinking.'],
      ['Isaea ka bote lang.', 'Only one bottle.', 'Ask which bottle; a gallon of tuba is also \'one\'.'],
      ['Kon may okasyon lang, bukon it permi.', 'Only on occasions, not always.', 'Ask binge amount on those occasions.'],
      ['Nagakurog ako sa aga kon owa ako it inom.', 'I shake in the morning when I have not had a drink.', 'Withdrawal; dependence likely; plan detox.'],
      ['Indi ko mabawasan.', 'I cannot cut down.', 'Loss of control; CAGE positive.'],
      ['Naanad eon ako magsigarilyo.', 'I am already used to smoking.', 'Zorc p. 17; ask sticks per day and quit attempts.'],
      ['Naggamit ako it shabu kato anay, pero owa eon.', 'I used shabu long ago, but not any more.', 'Ask last use, route, and psychotic symptoms then.'],
      ['Nag-away kami ku akon asawa tungod sa inom.', 'My spouse and I fought because of the drinking.', 'Harm to relationships; ask about violence and safety.'],
      ['Owa ako it problema sa inom.', 'I have no problem with drinking.', 'Minimising; get collateral from family.'],
      ['Nagamama ako adlaw-adlaw.', 'I chew betel every day.', 'Oral lesions; note tobacco in the quid.']
    ],
    cognition: [
      ['Indi ko madumduman.', 'I cannot remember.', 'Recall failure; note how many of three.'],
      ['Lipat eon ako. Mabuhay eon nga nagalipat ako.', 'I forget now. I have been forgetful a long time.', 'Duration of memory loss; ask family for onset.'],
      ['Ta-o ko.', 'I do not know.', 'Zorc p. 206; distinguish \'don\'t know\' from refusal.'],
      ['Huwebes makaron, siguro.', 'It is Thursday today, I think.', 'Hedged orientation; score the answer, note the hedge.'],
      ['Riya kita sa ospital sa Kalibo.', 'We are here at the hospital in Kalibo.', 'Oriented to place.'],
      ['Owa ako makaeskwela. Indi ako makabasa.', 'I did not go to school. I cannot read.', 'Skip reading and writing items; do not score them.'],
      ['Ano eon man ro ginhambae ninyo?', 'What was it you said again?', 'Attention or hearing; repeat once, then score.'],
      ['Baeay... lapis... owa eon ako kasayod ku isaea.', 'House... pencil... I no longer know the third.', 'Two of three recalled; offer a category cue.'],
      ['Syento, nobenta y tres, otsenta y sais...', 'One hundred, ninety-three, eighty-six...', 'Spanish-derived numbers are the norm for arithmetic; accept them.']
    ],
    collateral: [
      ['Igmanghod ko imaw.', 'He is my brother (she is my sister).', 'Ask who lives with the patient day to day.'],
      ['Kaibahan ko imaw sa baeay.', 'He lives with me.', 'Good informant; ask what they saw themselves.'],
      ['Mahipos imaw kato anay, mayad nga tawo.', 'He used to be quiet, a good person.', 'Premorbid baseline; note sudden change.'],
      ['Duha ka semana eon nga owa imaw it tueog.', 'For two weeks now he has not slept.', 'Acute onset; screen mania and psychosis.'],
      ['Nagahambae imaw nga isaea lang sa gabii.', 'He talks to himself at night.', 'Likely hallucinations; ask what he says.'],
      ['Naakig imaw ag ginbunae na ro anang tatay.', 'He got angry and hit his father.', 'Violence; assess safety at home and weapons.'],
      ['Ginbalighot namon imaw bangod indi namon imaw makontrol.', 'We tied him up because we could not control him.', 'Home restraint; check injuries; consider admission.'],
      ['Owa eon nana ginainom ro bueong.', 'He stopped taking his medicine.', 'Non-adherence; ask why: cost, side effects, insight.'],
      ['Ro anang lolo hay parehas man.', 'His grandfather was the same.', 'Positive family history; ask diagnosis and outcome.'],
      ['Nabarang kuno imaw, hambae it kurandero.', 'He was bewitched, the healer said.', 'Explanatory model; respect it, negotiate treatment.'],
      ['Ako ro magaatipan kana.', 'I will be the one to look after him.', 'Named caregiver; teach doses and warning signs.']
    ],
    children: [
      ['Ro anang lola ro nagaatipan kana.', 'His grandmother looks after him.', 'Ask where the parents are; who has authority.'],
      ['Nagaobra sa abroad ro anang nanay.', 'His mother works abroad.', 'Separation from mother; ask contact and when it began.'],
      ['Mas hinay imaw nakapanaw ag nakahambae sa iba.', 'He walked and talked later than others.', 'Developmental delay; screen hearing, autism, intellectual disability.'],
      ['Nag-eagnat imaw ag nagkurog ro anang eawas.', 'He had a fever and his body shook.', 'Possible febrile seizure; ask duration, recurrence, EEG.'],
      ['Permi imaw nagapae-at sa eskwelahan.', 'He is always absent from school.', 'School refusal or truancy; ask why and where he goes.'],
      ['Ginasunlog imaw ku iba nga unga sa eskwelahan.', 'Other children at school tease him.', 'Bullying; ask about hitting, online, and his mood.'],
      ['Bulingag gid imaw, indi magsunod.', 'He is very stubborn, he does not obey.', 'Oppositional behaviour; ask settings, onset, and discipline used.'],
      ['Ginahampak namon imaw kon eahog.', 'We spank him when he is naughty.', 'Ask what is used, marks, and frequency.'],
      ['Indi ko gusto magsugid.', 'I don\'t want to tell.', 'Reassure; do not push; offer another time or person.'],
      ['May nagkameot it akong eawas.', 'Someone touched my body.', 'Possible abuse: who, when, safety now; WCPD and DSWD.'],
      ['Nakahuna-huna ako nga gusto ko eon mapatay.', 'I have thought that I want to die.', 'Suicidal ideation: plan, means, attempts; tell the parent.']
    ],
    elderly: [
      ['Ako ro nagaatipan kana.', 'I am the one who looks after him.', 'Main caregiver: ask about strain and help.'],
      ['Hinay-hinay, mga daywa ka dag-on eon.', 'Slowly, about two years now.', 'Gradual course: think of dementia.'],
      ['Dayon lang, kahapon.', 'All at once, yesterday.', 'Sudden change: delirium or stroke until proven otherwise.'],
      ['Ginabalik-balik na ro pareho nga pamangkot.', 'He asks the same question again and again.', 'Recent memory loss.'],
      ['Nataeang imaw sa gwa.', 'He got lost outside.', 'Wandering: safety, ID bracelet, supervision.'],
      ['Nahueog imaw kahapon.', 'He fell yesterday.', 'Check for head injury, fracture, drug causes.'],
      ['Indi imaw makatueog kon gabii.', 'He cannot sleep at night.', 'Ask about night confusion and sedatives used.'],
      ['Nagahambae imaw nga may nagatakab it anang kwarta.', 'He says someone is stealing his money.', 'Theft delusion, or real financial abuse: ask both.'],
      ['Mingaw ako. Sa abroad ro akong mga unga.', 'I am lonely. My children are abroad.', 'Isolation; screen depression and suicide.'],
      ['Mas mayad pa kon patay eon ako.', 'It would be better if I were dead.', 'Suicidal ideation: plan, means; safety now.'],
      ['Nagaoy eon ako. Owa it nagabulig kakon.', 'I am tired. No one helps me.', 'Caregiver strain: respite, support, her own mood.']
    ],
    closing: [
      ['Owa ako it pangutana.', 'I have no questions.'],
      ['Pila ro bayad it bueong?', 'How much does the medicine cost?', 'Cost barrier; discuss generics or free supply.'],
      ['Pilambisis ko imnon?', 'How many times do I take it?'],
      ['Mabalik ako sa masunod nga semana.', 'I\'ll come back next week.'],
      ['Indi ako makabalik, maeayo ro baeay namon.', 'I can\'t come back, our house is far.', 'Access barrier; consider longer follow-up interval or RHU link.'],
      ['Saeamat gid, Dok.', 'Thank you very much, Doc.'],
      ['Maintindihan ko.', 'I understand.'],
      ['Indi ko maintindihan.', 'I don\'t understand.']
    ]
  }
};
