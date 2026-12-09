/* =========================================================
   EnglischLab – Inhalte für Klasse 9 (Gymnasium)
   Grammatik, Vokabeln, Lesen, Hören, Schreiben.
   Alles statisch und lokal – keine API, keine Datenbank.
   ========================================================= */

window.EN = (function () {
  "use strict";

  const topics = [
    {
      id: "tenses", no: "01", code: "T", tone: "lime", short: "Tenses",
      title: "Tenses – die Zeiten", kicker: "Grammar",
      h1: 'Tenses – <span class="grad">die Zeiten im Griff</span>',
      desc: "Simple present, past, present perfect, past perfect und future – wann welche Zeit?",
      lead: "Die Zeitform allein sagt wenig. Entscheidend ist, was du ausdrücken willst: ein Ergebnis, eine abgeschlossene Handlung oder etwas, das vor etwas anderem passiert ist. Hier lernst du, Signalwörter richtig zu lesen – und nicht nur auswendig zu lernen.",
      rules: [
        { tag: "Simple past", title: "Abgeschlossen + Zeitpunkt", text: "Eine Handlung ist vorbei und der Zeitpunkt ist klar oder bekannt. Signalwörter: <b>yesterday, last week, in 2019, two days ago</b>.", mini: "I saw him yesterday. / We moved here in 2020." },
        { tag: "Present perfect", title: "Bis jetzt oder Ergebnis", text: "Die Handlung ist wichtig für die <b>Gegenwart</b> oder dauert bis jetzt. Signalwörter: <b>just, already, yet, ever, never, since, for</b>.", mini: "I have lost my keys. (Ich habe sie jetzt nicht.)" },
        { tag: "Past perfect", title: "Die Vorvergangenheit", text: "Etwas war schon passiert, <b>bevor</b> eine andere Handlung in der Vergangenheit begann. Oft mit <b>after, before, by the time, when</b>.", mini: "The film had started when we arrived." },
        { tag: "Future", title: "will oder going to?", text: "<b>will</b>: spontaner Entschluss, Versprechen, Vorhersage. <b>going to</b>: Plan oder sichere Anzeichen.", mini: "I'll help you. / We're going to move house." }
      ],
      trick: { icon: "⏱", title: "Die Zeitlinie im Kopf", text: "Male dir drei Punkte: <b>vorher – jetzt – nachher</b>. Alles, was vor einem anderen Ereignis liegt, braucht das past perfect. Alles, was bis jetzt reicht oder jetzt ein Ergebnis hat, das present perfect. Alles mit klarem Vergangenheitsdatum: simple past." },
      mistakes: [
        { bad: "I have seen him yesterday.", good: "I saw him yesterday.", why: "„Yesterday“ ist ein klarer Vergangenheitszeitpunkt – dann simple past." },
        { bad: "She is knowing the answer.", good: "She knows the answer.", why: "Zustandsverben wie know, like, want stehen normalerweise nicht im progressive." },
        { bad: "When I came, he has already left.", good: "When I came, he had already left.", why: "Das Verlassen lag vor dem Ankommen – also past perfect." }
      ],
      merke: "Klarer Vergangenheitszeitpunkt → simple past. Bis jetzt / Ergebnis → present perfect. Vorvergangenheit → past perfect.",
      sets: [
        {
          id: "erkennen", title: "Zeit erkennen", sub: "Welche Zeitform passt? Lies den Satz und die Signalwörter.", items: [
            { label: "Present perfect vs simple past", type: "mc", q: "I ___ my keys. I can't find them anywhere.", options: ["lost", "have lost", "had lost"], a: 1, why: "Das Ergebnis zählt jetzt: Ich habe sie immer noch nicht. Deshalb present perfect.", tip: "Frage dich: Hat die Handlung noch etwas mit jetzt zu tun?" },
            { label: "Simple past", type: "mc", q: "We ___ to Italy last summer.", options: ["have gone", "went", "had gone"], a: 1, why: "„Last summer“ ist ein abgeschlossener Zeitpunkt in der Vergangenheit → simple past.", tip: "Signalwort: last summer." },
            { label: "Past progressive", type: "mc", q: "She ___ TV when the phone rang.", options: ["watched", "was watching", "has watched"], a: 1, why: "Die Handlung lief gerade, als etwas anderes passierte → past progressive.", tip: "when + kurze Handlung, while/was doing + lange Handlung." },
            { label: "Past perfect", type: "mc", q: "By the time we arrived, the film ___.", options: ["started", "has started", "had started"], a: 2, why: "Der Film begann vor unserer Ankunft → past perfect.", tip: "„By the time“ ist ein typisches Signal für die Vorvergangenheit." },
            { label: "Present progressive", type: "mc", q: "Look! It ___.", options: ["rains", "is raining", "has rained"], a: 1, why: "„Look!“ zeigt: Es passiert genau jetzt → present progressive.", tip: "Signalwörter: look, listen, right now, at the moment." },
            { label: "Present perfect", type: "mc", q: "I ___ here since 2020.", options: ["live", "am living", "have lived"], a: 2, why: "„Since 2020“ beschreibt einen Zeitraum bis jetzt → present perfect.", tip: "since + Startpunkt, for + Zeitdauer." },
            { label: "Past perfect", type: "mc", q: "He ___ his homework before he went out.", options: ["did", "has done", "had done"], a: 2, why: "Die Hausaufgaben waren vor dem Rausgehen fertig → past perfect.", tip: "before verbindet zwei Vergangenheitshandlungen." },
            { label: "Future", type: "mc", q: "Don't worry – I ___ you with that bag.", options: ["help", "will help", "helped"], a: 1, why: "Ein spontanes Angebot in dem Moment → will.", tip: "Spontan entschieden = will, vorher geplant = going to." }
          ]
        },
        {
          id: "luecken", title: "Lücken füllen", sub: "Setze das Verb in die richtige Zeitform. Schreib nur die Verbform.", items: [
            { label: "Past progressive", type: "fill", q: "They ___ (play) football when it started to rain.", a: ["were playing"], ph: "were playing", why: "Die Handlung lief bereits, als der Regen begann → past progressive.", tip: "they → were + Verb-ing." },
            { label: "Present perfect", type: "fill", q: "I ___ (not/see) him since Monday.", a: ["haven't seen", "have not seen"], ph: "haven't seen", why: "„Since Monday“ reicht bis jetzt → present perfect mit have/has + past participle.", tip: "Verneinung: haven't + seen." },
            { label: "Past perfect", type: "fill", q: "After she ___ (finish) her essay, she went to bed.", a: ["had finished"], ph: "had finished", why: "Das Essay war vor dem Ins-Bett-Gehen fertig → past perfect.", tip: "after + past perfect, then + simple past." },
            { label: "Simple past", type: "fill", q: "We ___ (visit) the museum last week.", a: ["visited"], ph: "visited", why: "„Last week“ ist abgeschlossen → simple past.", tip: "Regelmäßiges Verb: visit + -ed." },
            { label: "Present progressive", type: "fill", q: "Listen! Somebody ___ (sing).", a: ["is singing"], ph: "is singing", why: "„Listen!“ zeigt eine Handlung, die jetzt passiert → present progressive.", tip: "somebody ist Singular → is + Verb-ing." },
            { label: "Simple present", type: "fill", q: "He usually ___ (get up) at six.", a: ["gets up"], ph: "gets up", why: "„Usually“ beschreibt eine Gewohnheit → simple present. He/she/it bekommt ein -s.", tip: "get up → gets up." },
            { label: "Present perfect", type: "fill", q: "I ___ (already/read) the book.", a: ["have already read", "'ve already read"], ph: "have already read", why: "„Already“ und das Ergebnis jetzt → present perfect.", tip: "already steht zwischen have und Partizip." },
            { label: "Present perfect", type: "fill", q: "She ___ (live) in Bristol for three years.", a: ["has lived", "has been living"], ph: "has lived", why: "„For three years“ beschreibt einen Zeitraum bis jetzt → present perfect (oder present perfect progressive).", tip: "for + Zeitdauer." }
          ]
        },
        {
          id: "umformen", title: "Sätze umformen", sub: "Formuliere den Satz so um, dass die Bedeutung erhalten bleibt.", items: [
            { label: "Simple past → present perfect", type: "fill", q: "She started her job in 2019. (She still works there.) → She ___ there since 2019.", a: ["has worked"], ph: "has worked", why: "Die Handlung begann 2019 und dauert bis jetzt → present perfect mit since.", tip: "started + still → has worked since." },
            { label: "Past perfect", type: "fill", q: "First he ate, then he went out. → After he ___ , he went out.", a: ["had eaten"], ph: "had eaten", why: "Das Essen lag vor dem Rausgehen → past perfect.", tip: "eat – ate – eaten." },
            { label: "Present perfect", type: "fill", q: "I last saw her two years ago. → I ___ her for two years.", a: ["haven't seen", "have not seen"], ph: "haven't seen", why: "Seit zwei Jahren nicht gesehen – Zeitraum bis jetzt → present perfect verneint.", tip: "last saw ... ago → haven't seen ... for." },
            { label: "Past perfect", type: "fill", q: "The train left before we arrived. → When we arrived, the train ___ .", a: ["had left", "had already left"], ph: "had left", why: "Die Abfahrt lag vor der Ankunft → past perfect.", tip: "leave – left – left." },
            { label: "Backshift", type: "fill", q: "„I'm doing my homework now,“ he said. → He said (that) he ___ his homework then.", a: ["was doing"], ph: "was doing", why: "Aus present progressive wird in der indirekten Rede past progressive.", tip: "am/is/are doing → was/were doing." },
            { label: "Present perfect", type: "fill", q: "This is my first time in London. → I ___ to London before.", a: ["have never been"], ph: "have never been", why: "„Zum ersten Mal“ bedeutet: bis jetzt noch nie → present perfect mit never.", tip: "be – was/were – been." }
          ]
        }
      ]
    },

    {
      id: "passive", no: "02", code: "P", tone: "blue", short: "Passive",
      title: "The Passive Voice", kicker: "Grammar",
      h1: 'The Passive – <span class="grad">wer macht was?</span>',
      desc: "Vom Aktiv zum Passiv – in allen Zeiten, mit by-agent und personal passive.",
      lead: "Im Passiv steht die Handlung im Mittelpunkt, nicht die Person, die sie ausführt. Das ist praktisch, wenn der Täter unbekannt ist, nebensächlich ist oder man ihn nicht nennen will. Die Zeit steckt dabei immer in einer Form von <b>be</b>.",
      rules: [
        { tag: "Grundform", title: "be + past participle", text: "Das Objekt des Aktivsatzes wird zum Subjekt. Die Zeitform wandert in <b>be</b>, das Vollverb wird zum Partizip.", mini: "They built the bridge. → The bridge was built." },
        { tag: "By-agent", title: "Wann nenne ich den Täter?", text: "Nur wenn er wichtig ist: <b>by + Person</b>. Bei „someone / people / they“ ohne Namen lässt man ihn meist weg.", mini: "The novel was written by Orwell." },
        { tag: "Alle Zeiten", title: "Die Zeit bleibt sichtbar", text: "is built, was built, has been built, will be built, is being built, had been built, must be built.", mini: "The room is being cleaned. (gerade jetzt)" },
        { tag: "Personal passive", title: "People say that …", text: "Bei Verben des Sagens und Denkens wird die Person zum Subjekt: <b>He is said to be …</b>", mini: "People believe he is innocent. → He is believed to be innocent." }
      ],
      trick: { icon: "→", title: "Drei-Schritt-Umbau", text: "1. Objekt nach vorne. 2. Richtige Form von <b>be</b> einsetzen (Zeit aus dem Aktivsatz). 3. Vollverb ins past participle. Prüfe am Ende: Steht das Subjekt wirklich im Partizip? „was build“ ist der Klassiker – richtig ist <b>was built</b>." },
      mistakes: [
        { bad: "The house was build in 1990.", good: "The house was built in 1990.", why: "Nach be steht das past participle: build – built – built." },
        { bad: "The letter was wrote by Tom.", good: "The letter was written by Tom.", why: "write – wrote – written. „Wrote“ ist simple past, nicht Partizip." },
        { bad: "The car must repaired.", good: "The car must be repaired.", why: "Nach Modalverben braucht das Passiv immer be + Partizip." }
      ],
      merke: "Passiv = Form von be + past participle. Die Zeit steckt in be. Täter nur mit by, wenn wichtig.",
      sets: [
        {
          id: "formen", title: "Passiv erkennen", sub: "Wähle die richtige Passivform.", items: [
            { label: "Simple past passive", type: "mc", q: "The bridge ___ in 1998.", options: ["built", "was built", "is built"], a: 1, why: "1998 ist Vergangenheit, und die Brücke wird gebaut (passiv) → was built.", tip: "Zeit aus dem Satz: 1998 → past." },
            { label: "Present progressive passive", type: "mc", q: "The room ___ at the moment.", options: ["cleans", "is cleaning", "is being cleaned"], a: 2, why: "Gerade jetzt und passiv → is being + past participle.", tip: "at the moment → progressive." },
            { label: "Present perfect passive", type: "mc", q: "The letters ___ yet.", options: ["didn't send", "haven't been sent", "aren't sending"], a: 1, why: "„Yet“ und das Ergebnis jetzt, passiv → haven't been sent.", tip: "have/has + been + Partizip." },
            { label: "Future passive", type: "mc", q: "The car ___ tomorrow.", options: ["will repair", "will be repaired", "is repairing"], a: 1, why: "Zukunft und passiv → will be + past participle.", tip: "will + be + Partizip." },
            { label: "Simple present passive", type: "mc", q: "English ___ all over the world.", options: ["speaks", "is spoken", "is speaking"], a: 1, why: "English wird gesprochen – passiv, allgemeine Aussage → is spoken.", tip: "Wer spricht? People – nicht wichtig." },
            { label: "Simple past passive", type: "mc", q: "The thief ___ by the police yesterday.", options: ["arrested", "was arrested", "has arrested"], a: 1, why: "Der Dieb wurde verhaftet, Zeitpunkt yesterday → was arrested.", tip: "by the police nennt den Täter." }
          ]
        },
        {
          id: "umbauen", title: "Aktiv → Passiv", sub: "Formuliere den Satz ins Passiv. Schreib den kompletten Satz.", items: [
            { label: "Simple past", type: "fill", q: "Someone stole my bike. → My bike ___ .", a: ["was stolen"], ph: "was stolen", why: "Simple past passiv: was + stolen.", tip: "steal – stole – stolen." },
            { label: "Present progressive", type: "fill", q: "They are building a new school. → A new school ___ .", a: ["is being built"], ph: "is being built", why: "Present progressive passiv: is being + built.", tip: "are building → is being built." },
            { label: "Present perfect", type: "fill", q: "The teacher has corrected the tests. → The tests ___ .", a: ["have been corrected"], ph: "have been corrected", why: "Present perfect passiv: have been + corrected. Tests ist Plural.", tip: "has corrected → have been corrected." },
            { label: "Modal passive", type: "fill", q: "You must switch off your phone. → Your phone ___ .", a: ["must be switched off"], ph: "must be switched off", why: "Nach must steht im Passiv be + Partizip: must be switched off.", tip: "must + be + past participle." },
            { label: "Future passive", type: "fill", q: "They will publish the results tomorrow. → The results ___ tomorrow.", a: ["will be published"], ph: "will be published", why: "will be + published.", tip: "will + be + Partizip." },
            { label: "Personal passive", type: "fill", q: "Her parents gave her a bike. → She ___ a bike.", a: ["was given"], ph: "was given", why: "Bei Verben mit zwei Objekten kann die Person Subjekt werden: She was given a bike.", tip: "give – gave – given." },
            { label: "Negation", type: "fill", q: "Nobody can solve this problem. → This problem ___ .", a: ["cannot be solved", "can't be solved"], ph: "cannot be solved", why: "Nobody wird zu einer Verneinung: cannot be solved.", tip: "can + be + Partizip." }
          ]
        },
        {
          id: "profi", title: "Passiv-Profi", sub: "Anspruchsvollere Passivformen und Sonderfälle.", items: [
            { label: "Reporting passive", type: "fill", q: "People believe that he is innocent. → He ___ innocent.", a: ["is believed to be"], ph: "is believed to be", why: "Personal passive bei Verben des Denkens: is believed to be.", tip: "People believe → He is believed to …" },
            { label: "Reporting passive", type: "fill", q: "People say that the castle is haunted. → The castle ___ haunted.", a: ["is said to be"], ph: "is said to be", why: "is said to be = man sagt, dass es … ist.", tip: "say → is said to." },
            { label: "Causative passive", type: "fill", q: "They made him work overtime. → He ___ work overtime.", a: ["was made to"], ph: "was made to", why: "Nach make steht im Passiv der to-Infinitiv: was made to work.", tip: "make somebody do → be made to do." },
            { label: "Present progressive passive", type: "fill", q: "Someone is following us. → We ___ .", a: ["are being followed"], ph: "are being followed", why: "are being + followed.", tip: "follow → followed." },
            { label: "Modal passive", type: "fill", q: "You should water the plants. → The plants ___ .", a: ["should be watered"], ph: "should be watered", why: "should + be + watered.", tip: "should + be + Partizip." },
            { label: "Negation", type: "fill", q: "They didn't invite me. → I ___ .", a: ["wasn't invited", "was not invited"], ph: "wasn't invited", why: "Simple past passiv verneint: wasn't invited.", tip: "didn't invite → wasn't invited." }
          ]
        }
      ]
    },

    {
      id: "reported", no: "03", code: "RS", tone: "coral", short: "Reported Speech",
      title: "Reported Speech", kicker: "Grammar",
      h1: 'Reported Speech – <span class="grad">Wiedergeben, was gesagt wurde</span>',
      desc: "Backshift, Pronomen, Zeit- und Ortsangaben, Fragen und Aufforderungen.",
      lead: "In der indirekten Rede erzählst du, was jemand gesagt hat – ohne die Worte wörtlich zu wiederholen. Dabei verschiebt sich die Zeit eine Stufe nach hinten (backshift), und auch Pronomen sowie Zeit- und Ortsangaben ändern sich.",
      rules: [
        { tag: "Backshift", title: "Eine Stufe zurück", text: "present → past, past → past perfect, will → would, can → could. Aus <b>„I am tired“</b> wird <b>he was tired</b>.", mini: "„I have lost it.“ → He said he had lost it." },
        { tag: "Pronomen & Zeit", title: "Alles mitverschieben", text: "I → he/she, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that.", mini: "today → that day, ago → before" },
        { tag: "Fragen", title: "if / whether – ohne do", text: "Ja/Nein-Fragen werden mit <b>if</b> oder <b>whether</b> eingeleitet. W-Fragen behalten das Fragewort. Die Wortstellung wird normal, <b>do/does/did fallen weg</b>.", mini: "„Where do you live?“ → She asked where I lived." },
        { tag: "Aufforderungen", title: "tell / ask + to", text: "Befehle: <b>tell somebody to do</b>, Bitten: <b>ask somebody to do</b>, Verbote: <b>tell somebody not to do</b>.", mini: "„Don't be late.“ → She told us not to be late." }
      ],
      trick: { icon: "↩", title: "say oder tell?", text: "<b>tell</b> braucht immer eine Person: tell me / tell him / tell us. <b>say</b> steht ohne Person oder mit to: say (that) … / say to me (that) … Nie „He said me“. Und: Bei Fragen gibt es kein Fragezeichen mehr." },
      mistakes: [
        { bad: "He said me that he was tired.", good: "He told me that he was tired.", why: "tell + Person. say ohne Person oder mit to." },
        { bad: "She asked me where was I.", good: "She asked me where I was.", why: "In der indirekten Frage gilt normale Wortstellung: Fragewort + Subjekt + Verb." },
        { bad: "He said he will come.", good: "He said he would come.", why: "will wird in der indirekten Rede zu would (backshift)." }
      ],
      merke: "Backshift: present → past, will → would, can → could. Fragen: if/whether, keine do-Form, normale Wortstellung. Befehle: tell/ask + to.",
      sets: [
        {
          id: "backshift", title: "Backshift", sub: "Wandle die direkte Rede in indirekte Rede um.", items: [
            { label: "Present → past", type: "fill", q: "„I am tired,“ she said. → She said (that) she ___ tired.", a: ["was"], ph: "was", why: "am wird zu was (backshift).", tip: "I am → she was." },
            { label: "Will → would", type: "fill", q: "„We will visit you tomorrow,“ they said. → They said (that) they ___ us the next day.", a: ["would visit"], ph: "would visit", why: "will → would, tomorrow → the next day.", tip: "will visit → would visit." },
            { label: "Present perfect → past perfect", type: "fill", q: "„I have lost my phone,“ he said. → He said (that) he ___ his phone.", a: ["had lost"], ph: "had lost", why: "have lost → had lost.", tip: "have + Partizip → had + Partizip." },
            { label: "Can → could", type: "fill", q: "„I can't come today,“ she said. → She said (that) she ___ come that day.", a: ["couldn't", "could not"], ph: "couldn't", why: "can't → couldn't, today → that day.", tip: "can → could." },
            { label: "Past → past perfect", type: "fill", q: "„My parents bought a new car yesterday,“ Tom said. → Tom said (that) his parents ___ a new car the day before.", a: ["had bought"], ph: "had bought", why: "bought (simple past) → had bought, yesterday → the day before.", tip: "buy – bought – bought." },
            { label: "Past → past perfect", type: "fill", q: "„I saw her last week,“ he said. → He said (that) he ___ her the week before.", a: ["had seen"], ph: "had seen", why: "saw → had seen, last week → the week before.", tip: "see – saw – seen." },
            { label: "Present progressive", type: "fill", q: "„We are watching a film now,“ they said. → They said (that) they ___ a film then.", a: ["were watching"], ph: "were watching", why: "are watching → were watching, now → then.", tip: "are → were." },
            { label: "Will → would", type: "fill", q: "„I'll call you tonight,“ she said. → She said (that) she ___ me that night.", a: ["would call"], ph: "would call", why: "will → would, tonight → that night.", tip: "I'll = I will → she would." }
          ]
        },
        {
          id: "fragen", title: "Indirekte Fragen", sub: "Achte auf if/whether und die Wortstellung.", items: [
            { label: "Ja/Nein-Frage", type: "fill", q: "„Did you see the match?“ he asked. → He asked ___ I had seen the match.", a: ["if", "whether"], ph: "if / whether", why: "Ja/Nein-Fragen werden mit if oder whether eingeleitet. did see → had seen.", tip: "Kein Fragezeichen, keine do-Form." },
            { label: "W-Frage", type: "fill", q: "„Where do you live?“ she asked. → She asked where I ___ .", a: ["lived"], ph: "lived", why: "do you live → I lived. Normale Wortstellung.", tip: "Fragewort + Subjekt + Verb." },
            { label: "Ja/Nein-Frage", type: "fill", q: "„Are you coming to the party?“ she asked. → She asked ___ I was coming to the party.", a: ["if", "whether"], ph: "if / whether", why: "are coming → was coming, Einleitung mit if/whether.", tip: "Ja/Nein-Frage → if/whether." },
            { label: "W-Frage", type: "fill", q: "„What time does the train leave?“ he asked. → He asked what time the train ___ .", a: ["left"], ph: "left", why: "does leave → left. Keine do-Form in der indirekten Frage.", tip: "does + Verb → Verb in der Vergangenheit." },
            { label: "W-Frage", type: "fill", q: "„Why did she leave?“ they asked. → They asked why she ___ .", a: ["had left"], ph: "had left", why: "did leave (simple past) → had left (past perfect).", tip: "Backshift bei Fragen genauso." },
            { label: "Ja/Nein-Frage", type: "fill", q: "„Have you finished your homework?“ Mum asked. → Mum asked ___ I had finished my homework.", a: ["if", "whether"], ph: "if / whether", why: "have finished → had finished, Einleitung mit if/whether.", tip: "Kein Fragezeichen am Ende." }
          ]
        },
        {
          id: "befehle", title: "Befehle & Bitten", sub: "tell, ask und not to – die richtige Struktur.", items: [
            { label: "Verbot", type: "fill", q: "„Don't be late,“ the teacher told us. → The teacher told us ___ late.", a: ["not to be"], ph: "not to be", why: "Verbot: tell somebody not to do something.", tip: "not + to + Verb." },
            { label: "Bitte", type: "fill", q: "„Please help me,“ he asked. → He asked me ___ him.", a: ["to help"], ph: "to help", why: "Bitte: ask somebody to do something.", tip: "ask + Person + to + Verb." },
            { label: "Befehl", type: "fill", q: "„Close the door,“ she said to him. → She told ___ the door.", a: ["him to close"], ph: "him to close", why: "tell + Person + to + Verb: him to close.", tip: "said to him → told him." },
            { label: "Verbot", type: "fill", q: "„Don't touch the wires!“ he warned us. → He warned us ___ the wires.", a: ["not to touch"], ph: "not to touch", why: "warn somebody not to do something.", tip: "not to + Verb." },
            { label: "say vs tell", type: "fill", q: "„I'm sorry,“ she said. → She ___ me (that) she was sorry.", a: ["told"], ph: "told", why: "Mit Person nach dem Verb brauchst du tell: told me.", tip: "Nie „said me“." },
            { label: "Ratschlag", type: "fill", q: "„You should study more,“ my teacher said. → My teacher ___ me to study more.", a: ["told", "advised"], ph: "told / advised", why: "Ratschlag als Aufforderung: told/advised me to study more.", tip: "should → advise somebody to." }
          ]
        }
      ]
    },

    {
      id: "conditionals", no: "04", code: "IF", tone: "ink", short: "If-Clauses",
      title: "Conditionals", kicker: "Grammar",
      h1: 'If-Clauses – <span class="grad">Was wäre, wenn …?</span>',
      desc: "Typ 1, 2, 3 und gemischte Bedingungssätze sicher unterscheiden.",
      lead: "Bedingungssätze beschreiben, was passiert, wenn etwas anderes passiert – oder was passiert wäre, wenn etwas anders gelaufen wäre. Die drei Grundtypen unterscheiden sich darin, wie realistisch die Bedingung ist. Wichtig: Im if-Teil steht nie will oder would.",
      rules: [
        { tag: "Typ 1", title: "If + present, will", text: "Realistisch und möglich. If + simple present, Hauptsatz mit <b>will</b> (oder can/may).", mini: "If it rains, we will stay at home." },
        { tag: "Typ 2", title: "If + past, would", text: "Unrealistisch oder unwahrscheinlich im Jetzt. If + simple past, Hauptsatz mit <b>would</b>. Bei „to be“ oft <b>were</b>.", mini: "If I were you, I would apologise." },
        { tag: "Typ 3", title: "If + past perfect, would have", text: "Unrealistisch in der Vergangenheit – es ist schon anders gelaufen. If + past perfect, Hauptsatz mit <b>would have + past participle</b>.", mini: "If she had studied, she would have passed." },
        { tag: "Mixed", title: "Vergangenheit → Gegenwart", text: "Bedingung in der Vergangenheit, Folge im Jetzt: If + past perfect, <b>would + Infinitiv</b>.", mini: "If he hadn't missed the train, he would be here now." }
      ],
      trick: { icon: "?", title: "Zwei Regeln, die fast alles retten", text: "1. <b>If + present, never will.</b> „If it will rain“ ist falsch – richtig ist „if it rains“. 2. <b>If + had, never would have.</b> „If I would have known“ ist falsch – richtig ist „if I had known“. Wenn du nur diese zwei Sätze beherrschst, klingst du sofort besser." },
      mistakes: [
        { bad: "If I would have time, I would help you.", good: "If I had time, I would help you.", why: "Im if-Teil von Typ 2 steht simple past, kein would." },
        { bad: "If it will rain tomorrow, we will stay at home.", good: "If it rains tomorrow, we will stay at home.", why: "Im if-Teil steht nie will – auch nicht bei Zukunft." },
        { bad: "I would have went there.", good: "I would have gone there.", why: "Nach would have steht das past participle: go – went – gone." }
      ],
      merke: "Typ 1: if + present, will. Typ 2: if + past, would. Typ 3: if + past perfect, would have + Partizip. Nie will/would im if-Teil.",
      sets: [
        {
          id: "typ", title: "Typ erkennen", sub: "Welche Form passt in die Lücke?", items: [
            { label: "Typ 2", type: "mc", q: "If I had more time, I ___ more books.", options: ["will read", "would read", "would have read"], a: 1, why: "Unrealistisch im Jetzt → Typ 2: would + Infinitiv.", tip: "if + past, would + Infinitiv." },
            { label: "Typ 0", type: "mc", q: "If you heat ice, it ___.", options: ["melts", "will melt", "would melt"], a: 0, why: "Allgemeine Wahrheit → Typ 0: if + present, present.", tip: "Naturgesetze: beide Teile present." },
            { label: "Typ 1", type: "mc", q: "If it rains tomorrow, we ___ at home.", options: ["stay", "will stay", "would stay"], a: 1, why: "Möglich in der Zukunft → Typ 1: if + present, will.", tip: "Im if-Teil kein will." },
            { label: "Typ 3", type: "mc", q: "If she ___ harder, she would have passed.", options: ["studied", "had studied", "would study"], a: 1, why: "Vergangenheit, nicht mehr änderbar → Typ 3: had studied.", tip: "would have + Partizip im Hauptsatz." },
            { label: "Typ 2", type: "mc", q: "I would tell you if I ___ the answer.", options: ["know", "knew", "had known"], a: 1, why: "Unrealistisch im Jetzt → simple past im if-Teil.", tip: "know → knew." },
            { label: "Mixed", type: "mc", q: "If he ___ the train, he would be here now.", options: ["didn't miss", "hadn't missed", "wouldn't miss"], a: 1, why: "Vergangene Bedingung, Folge im Jetzt → Mixed: had not missed.", tip: "would be (jetzt) + had missed (damals)." },
            { label: "Unless", type: "mc", q: "We won't go out ___ it stops raining.", options: ["if", "unless", "when"], a: 1, why: "unless = if not: Wir gehen nicht raus, außer es hört auf zu regnen.", tip: "unless = wenn nicht." },
            { label: "Typ 2", type: "mc", q: "If I ___ you, I would apologise.", options: ["am", "was", "were"], a: 2, why: "Im Typ 2 steht bei to be oft were – auch bei I/he/she.", tip: "If I were you …" }
          ]
        },
        {
          id: "luecken", title: "Lücken füllen", sub: "Setze das Verb in die richtige Form.", items: [
            { label: "Typ 1", type: "fill", q: "If it ___ (rain) tomorrow, we will stay at home.", a: ["rains"], ph: "rains", why: "if + simple present, Hauptsatz will → rains.", tip: "it + Verb mit -s." },
            { label: "Typ 2", type: "fill", q: "If I ___ (be) you, I would apologise.", a: ["were"], ph: "were", why: "Typ 2 mit to be: If I were you …", tip: "were gilt für alle Personen." },
            { label: "Typ 3", type: "fill", q: "If she ___ (study) harder, she would have passed.", a: ["had studied"], ph: "had studied", why: "Typ 3: if + past perfect.", tip: "had + studied." },
            { label: "Typ 3", type: "fill", q: "I wouldn't have been late if I ___ (leave) earlier.", a: ["had left"], ph: "had left", why: "Typ 3: if + had + past participle.", tip: "leave – left – left." },
            { label: "Typ 1", type: "fill", q: "We will go to the beach if the weather ___ (be) nice.", a: ["is"], ph: "is", why: "if + present, will im Hauptsatz → is.", tip: "the weather is." },
            { label: "Typ 2", type: "fill", q: "If I ___ (know) the answer, I would tell you.", a: ["knew"], ph: "knew", why: "Typ 2: simple past im if-Teil.", tip: "know – knew – known." },
            { label: "Unless", type: "fill", q: "Unless you ___ (hurry), you will miss the bus.", a: ["hurry"], ph: "hurry", why: "unless = if not, danach simple present.", tip: "Unless you hurry = If you don't hurry." },
            { label: "Mixed", type: "fill", q: "If he ___ (not/miss) the train, he would be here now.", a: ["hadn't missed", "had not missed"], ph: "hadn't missed", why: "Mixed: vergangene Bedingung (hadn't missed), Folge jetzt (would be).", tip: "had not + missed." }
          ]
        },
        {
          id: "umformen", title: "Umformen", sub: "Baue aus der Situation einen Bedingungssatz.", items: [
            { label: "Typ 2", type: "fill", q: "I don't have a car, so I can't drive you. → If I ___ a car, I would drive you.", a: ["had"], ph: "had", why: "Unrealistisch im Jetzt → Typ 2: If I had a car …", tip: "have → had." },
            { label: "Typ 3", type: "fill", q: "She didn't study, so she failed. → If she ___ , she wouldn't have failed.", a: ["had studied"], ph: "had studied", why: "Vergangenheit, nicht mehr änderbar → Typ 3.", tip: "didn't study → had studied." },
            { label: "Typ 1", type: "fill", q: "Hurry up, or you'll miss the train. → If you ___ , you'll miss the train.", a: ["don't hurry", "do not hurry"], ph: "don't hurry", why: "or = if not: If you don't hurry, …", tip: "Hurry up → don't hurry." },
            { label: "Typ 2", type: "fill", q: "I'm not you, so I can't decide. → If I ___ you, I would decide.", a: ["were"], ph: "were", why: "If I were you – typischer Typ 2.", tip: "to be → were." },
            { label: "Typ 3", type: "fill", q: "He didn't tell me, so I didn't help. → If he ___ me, I would have helped.", a: ["had told"], ph: "had told", why: "Vergangene Bedingung → had told.", tip: "tell – told – told." },
            { label: "Typ 2", type: "fill", q: "We don't have a map, so we're lost. → If we ___ a map, we wouldn't be lost.", a: ["had"], ph: "had", why: "Unrealistisch im Jetzt → Typ 2 mit had.", tip: "have → had." }
          ]
        }
      ]
    },

    {
      id: "relative", no: "05", code: "RC", tone: "lime", short: "Relative Clauses",
      title: "Relative Clauses", kicker: "Grammar",
      h1: 'Relative Clauses – <span class="grad">Personen, Dinge, Orte verbinden</span>',
      desc: "who, which, that, whose, where, when – defining und non-defining.",
      lead: "Relativsätze sind kleine Zusatzinformationen, die direkt an ein Nomen andocken. Auf Deutsch sagst du „der Mann, der …“ – auf Englisch brauchst du das passende relative pronoun. Und bei Kommas wird es besonders: Dann darfst du kein <b>that</b> benutzen.",
      rules: [
        { tag: "Personen", title: "who / that", text: "Für Personen: <b>who</b> (oder that in defining clauses). Für Dinge: <b>which</b> (oder that).", mini: "The girl who won is my sister." },
        { tag: "Besitz", title: "whose", text: "whose = dessen/deren. Es ersetzt einen Possessivbegleiter (his/her/its/their).", mini: "The boy whose bike was stolen …" },
        { tag: "Ort & Zeit", title: "where / when", text: "where für Orte, when für Zeiten – nur wenn die Präposition nicht davorsteht.", mini: "the house where I grew up / the year when I met her" },
        { tag: "Non-defining", title: "Kommas = Zusatzinfo", text: "Mit Kommas ist die Information nicht lebensnotwendig. Dann: <b>kein that</b>, und das Pronomen darf nicht wegfallen.", mini: "My brother, who lives in Berlin, is a doctor." }
      ],
      trick: { icon: "👤", title: "whose oder who's?", text: "<b>whose</b> = dessen/deren (Besitz). <b>who's</b> = who is / who has. Wenn du „who is“ einsetzen kannst, schreib who's – sonst whose. Und: Bei einem contact clause fällt das Pronomen einfach weg: <i>The pizza we ordered …</i>" },
      mistakes: [
        { bad: "The man who he called me.", good: "The man who called me.", why: "Das relative pronoun ersetzt das Subjekt – kein zusätzliches he." },
        { bad: "The book who I bought.", good: "The book which/that I bought.", why: "who nur für Personen, für Dinge which oder that." },
        { bad: "My brother, that lives in Berlin, is a doctor.", good: "My brother, who lives in Berlin, is a doctor.", why: "In non-defining clauses ist that nicht erlaubt." }
      ],
      merke: "Person → who, Ding → which/that, Besitz → whose, Ort → where, Zeit → when. Nach Komma nie that.",
      sets: [
        {
          id: "pronomen", title: "Pronomen wählen", sub: "Welches relative pronoun passt?", items: [
            { label: "Person", type: "mc", q: "The girl ___ won the prize is my sister.", options: ["which", "who", "whose"], a: 1, why: "Person als Subjekt → who.", tip: "Menschen → who." },
            { label: "Ort", type: "mc", q: "This is the house ___ I grew up.", options: ["which", "where", "who"], a: 1, why: "Ort → where (in dem ich aufwuchs).", tip: "house = Ort." },
            { label: "Ding", type: "mc", q: "The book ___ I bought yesterday is boring.", options: ["who", "which", "where"], a: 1, why: "Ding → which (oder that).", tip: "book = Sache." },
            { label: "Besitz", type: "mc", q: "That's the boy ___ bike was stolen.", options: ["who", "whose", "which"], a: 1, why: "Der Besitz (sein Fahrrad) → whose.", tip: "whose + Nomen." },
            { label: "Zeit", type: "mc", q: "2019 was the year ___ I met her.", options: ["which", "when", "where"], a: 1, why: "Zeitangabe → when.", tip: "year = Zeit." },
            { label: "Non-defining", type: "mc", q: "My brother, ___ lives in Berlin, is a doctor.", options: ["that", "who", "which"], a: 1, why: "Person + Kommas → who. that ist nach Komma nicht erlaubt.", tip: "Nach Komma kein that." },
            { label: "Ding", type: "mc", q: "The film ___ we watched was amazing.", options: ["who", "that", "where"], a: 1, why: "Ding → that (oder which).", tip: "film = Sache." },
            { label: "Grund", type: "mc", q: "This is the reason ___ I called you.", options: ["which", "why", "where"], a: 1, why: "reason → why ist typisch: the reason why.", tip: "the reason why." }
          ]
        },
        {
          id: "verbinden", title: "Sätze verbinden", sub: "Füge die beiden Sätze mit einem Relativpronomen zusammen.", items: [
            { label: "Besitz", type: "fill", q: "I met a man. His daughter plays tennis. → I met a man ___ daughter plays tennis.", a: ["whose"], ph: "whose", why: "his daughter → whose daughter.", tip: "whose ersetzt his/her/their." },
            { label: "Ding", type: "fill", q: "This is the film. It won the Oscar. → This is the film ___ won the Oscar.", a: ["which", "that"], ph: "which / that", why: "Ding als Subjekt → which oder that.", tip: "It → which/that." },
            { label: "Ort", type: "fill", q: "The restaurant was good. We ate there. → The restaurant ___ we ate was good.", a: ["where"], ph: "where", why: "there (Ort) → where.", tip: "We ate there → where we ate." },
            { label: "Person als Objekt", type: "fill", q: "The woman is my aunt. You saw her yesterday. → The woman ___ you saw yesterday is my aunt.", a: ["who", "that", "whom"], ph: "who / that", why: "Person als Objekt → who/that/whom.", tip: "You saw her → who you saw." },
            { label: "Besitz", type: "fill", q: "I know a girl. Her brother is in my class. → I know a girl ___ brother is in my class.", a: ["whose"], ph: "whose", why: "her brother → whose brother.", tip: "Besitz → whose." },
            { label: "Ort", type: "fill", q: "This is the town. I was born there. → This is the town ___ I was born.", a: ["where"], ph: "where", why: "there → where.", tip: "I was born there → where I was born." },
            { label: "Zeit", type: "fill", q: "Do you remember the day? We first met then. → Do you remember the day ___ we first met?", a: ["when"], ph: "when", why: "then (Zeit) → when.", tip: "the day when." }
          ]
        },
        {
          id: "feinheiten", title: "Contact Clauses & Kommas", sub: "Sonderfälle, bei denen viele Punkte verlieren.", items: [
            { label: "Contact clause", type: "mc", q: "Welcher Satz ist richtig?", options: ["The pizza we ordered was delicious.", "The pizza that we ordered it was delicious.", "The pizza who we ordered was delicious."], a: 0, why: "Im contact clause fällt das Pronomen weg – und „it“ darf nicht zusätzlich stehen.", tip: "The pizza we ordered …" },
            { label: "Non-defining", type: "fill", q: "My sister, ___ is a teacher, lives in Leeds.", a: ["who"], ph: "who", why: "Person + Kommas → who, kein that.", tip: "Nach Komma kein that." },
            { label: "Besitz", type: "fill", q: "The man ___ car was stolen called the police.", a: ["whose"], ph: "whose", why: "Sein Auto → whose car.", tip: "whose + Nomen." },
            { label: "Ort", type: "fill", q: "This is the café ___ we met.", a: ["where"], ph: "where", why: "Ort → where.", tip: "café = Ort." },
            { label: "Präposition am Ende", type: "fill", q: "The film ___ I told you about starts at eight.", a: ["which", "that"], ph: "which / that", why: "Ding → which/that; die Präposition about steht am Ende.", tip: "the film which I told you about." },
            { label: "Everything", type: "fill", q: "Everything ___ he said was true.", a: ["that"], ph: "that", why: "Nach everything, something, nothing steht that, nicht which.", tip: "everything that." },
            { label: "The only", type: "fill", q: "The only person ___ can help is you.", a: ["who", "that"], ph: "who / that", why: "Person → who/that; nach „the only“ ist that besonders üblich.", tip: "the only person who/that." }
          ]
        }
      ]
    },

    {
      id: "gerund", no: "06", code: "GI", tone: "blue", short: "Gerund & Infinitive",
      title: "Gerund & Infinitive", kicker: "Grammar",
      h1: 'Gerund & Infinitive – <span class="grad">-ing oder to?</span>',
      desc: "enjoy reading, decide to go – und die Fälle, in denen die Bedeutung kippt.",
      lead: "Manche Verben nehmen das Gerund (-ing), manche den to-Infinitiv, und nach Präpositionen kommt sowieso immer -ing. Klingt nach Auswendiglernen – ist aber machbar, wenn du in Gruppen lernst. Und bei stop, remember und try ändert sich sogar die Bedeutung.",
      rules: [
        { tag: "Gerund", title: "Verb + -ing", text: "Nach <b>enjoy, avoid, mind, suggest, finish, keep, practise, look forward to, be used to</b> und nach Präpositionen.", mini: "I enjoy reading. / I'm good at drawing." },
        { tag: "Infinitive", title: "Verb + to", text: "Nach <b>decide, hope, promise, plan, want, need, agree, refuse, learn, afford</b>.", mini: "She decided to apply." },
        { tag: "Objekt + to", title: "tell/ask/want somebody to", text: "Bei vielen Verben steht zwischen Verb und to-Infinitiv eine Person: <b>want somebody to do</b>, <b>ask somebody to do</b>.", mini: "I want you to come." },
        { tag: "Bedeutung", title: "stop, remember, forget, try", text: "<b>stop smoking</b> = aufhören; <b>stop to smoke</b> = anhalten, um zu rauchen. <b>remember to lock</b> = daran denken; <b>remember locking</b> = sich erinnern.", mini: "I stopped to rest. vs I stopped working." }
      ],
      trick: { icon: "ing", title: "Die Präpositions-Regel", text: "Wenn vor der Lücke eine Präposition steht – <b>at, of, in, about, for, to als Präposition</b> – kommt immer das Gerund. Deshalb: <i>look forward to seeing you</i>, <i>good at maths</i>, <i>interested in learning</i>. Das „to“ in „look forward to“ ist keine Infinitiv-Endung!" },
      mistakes: [
        { bad: "I enjoy to read.", good: "I enjoy reading.", why: "enjoy + Gerund." },
        { bad: "I look forward to see you.", good: "I look forward to seeing you.", why: "look forward to + Gerund – to ist hier Präposition." },
        { bad: "He suggested to go home.", good: "He suggested going home.", why: "suggest + Gerund." }
      ],
      merke: "enjoy/avoid/mind/suggest + -ing. decide/hope/promise/want + to. Nach Präposition immer -ing. stop/remember/try ändern die Bedeutung.",
      sets: [
        {
          id: "form", title: "Form wählen", sub: "Gerund oder to-Infinitiv?", items: [
            { label: "enjoy + gerund", type: "mc", q: "I enjoy ___ crime novels.", options: ["to read", "reading", "read"], a: 1, why: "enjoy + Gerund: enjoy reading.", tip: "enjoy gehört zur -ing-Gruppe." },
            { label: "decide + to", type: "mc", q: "She decided ___ for the job.", options: ["applying", "to apply", "apply"], a: 1, why: "decide + to-Infinitiv.", tip: "decide to do something." },
            { label: "mind + gerund", type: "mc", q: "Would you mind ___ the window?", options: ["to open", "opening", "open"], a: 1, why: "mind + Gerund: Would you mind opening …?", tip: "mind gehört zur -ing-Gruppe." },
            { label: "promise + to", type: "mc", q: "He promised ___ me.", options: ["helping", "to help", "help"], a: 1, why: "promise + to-Infinitiv.", tip: "promise to do something." },
            { label: "avoid + gerund", type: "mc", q: "They avoid ___ fast food.", options: ["to eat", "eating", "eat"], a: 1, why: "avoid + Gerund.", tip: "avoid gehört zur -ing-Gruppe." },
            { label: "look forward to + gerund", type: "mc", q: "I'm looking forward to ___ you.", options: ["see", "seeing", "to see"], a: 1, why: "look forward to + Gerund, weil to hier Präposition ist.", tip: "to + -ing." },
            { label: "let + bare infinitive", type: "mc", q: "Let me ___ you.", options: ["to help", "helping", "help"], a: 2, why: "Nach let steht der Infinitiv ohne to.", tip: "let somebody do." },
            { label: "would rather", type: "mc", q: "I'd rather ___ at home.", options: ["to stay", "staying", "stay"], a: 2, why: "would rather + Infinitiv ohne to.", tip: "I'd rather stay." }
          ]
        },
        {
          id: "luecken", title: "Lücken füllen", sub: "Setze die richtige Form des Verbs ein.", items: [
            { label: "suggest + gerund", type: "fill", q: "She suggested ___ (go) to the cinema.", a: ["going"], ph: "going", why: "suggest + Gerund.", tip: "go → going." },
            { label: "be used to + gerund", type: "fill", q: "He is used to ___ (work) late.", a: ["working"], ph: "working", why: "be used to + Gerund = gewohnt sein zu.", tip: "to ist Präposition." },
            { label: "stop to", type: "fill", q: "We stopped ___ (have) a break.", a: ["to have"], ph: "to have", why: "stop to do = anhalten, um etwas zu tun.", tip: "Zweck → to-Infinitiv." },
            { label: "remember to", type: "fill", q: "Remember ___ (lock) the door when you leave.", a: ["to lock"], ph: "to lock", why: "remember to do = daran denken, etwas zu tun.", tip: "Zukunft → to." },
            { label: "can't help + gerund", type: "fill", q: "I can't help ___ (laugh) when I see him.", a: ["laughing"], ph: "laughing", why: "can't help + Gerund = nicht anders können.", tip: "help + -ing." },
            { label: "agree + to", type: "fill", q: "They agreed ___ (meet) at six.", a: ["to meet"], ph: "to meet", why: "agree + to-Infinitiv.", tip: "agree to do." },
            { label: "afraid of + gerund", type: "fill", q: "She is afraid of ___ (fly).", a: ["flying"], ph: "flying", why: "Nach der Präposition of steht das Gerund.", tip: "of + -ing." },
            { label: "make + bare infinitive", type: "fill", q: "He made me ___ (wait) for an hour.", a: ["wait"], ph: "wait", why: "make somebody do – Infinitiv ohne to.", tip: "make me wait." }
          ]
        },
        {
          id: "bedeutung", title: "Bedeutung checken", sub: "Was bedeutet der Satz wirklich?", items: [
            { label: "stop + gerund", type: "mc", q: "„I stopped smoking.“ bedeutet:", options: ["Ich habe pausiert, um zu rauchen.", "Ich habe mit dem Rauchen aufgehört.", "Ich habe aufgehört, um zu rauchen."], a: 1, why: "stop + Gerund = mit etwas aufhören.", tip: "stop smoking = aufhören zu rauchen." },
            { label: "stop + to", type: "mc", q: "„I stopped to smoke.“ bedeutet:", options: ["Ich habe mit dem Rauchen aufgehört.", "Ich habe angehalten, um zu rauchen.", "Ich rauche nie."], a: 1, why: "stop to do = anhalten, um etwas zu tun.", tip: "to = Zweck." },
            { label: "remember + to", type: "mc", q: "„Remember to call her.“ bedeutet:", options: ["Du hast sie in der Vergangenheit angerufen.", "Vergiss nicht, sie anzurufen.", "Du erinnerst dich ans Anrufen."], a: 1, why: "remember to do = daran denken, etwas noch zu tun.", tip: "Zukunft → to." },
            { label: "remember + gerund", type: "mc", q: "„I remember locking the door.“ bedeutet:", options: ["Ich habe die Erinnerung, abgeschlossen zu haben.", "Ich muss die Tür später abschließen.", "Ich habe vergessen abzuschließen."], a: 0, why: "remember + Gerund = sich an eine vergangene Handlung erinnern.", tip: "Vergangenheit → -ing." },
            { label: "try + to", type: "mc", q: "„He tried to open the window.“ bedeutet:", options: ["Er hat experimentiert, ob das Öffnen hilft.", "Er hat versucht, das Fenster zu öffnen.", "Er hat das Fenster problemlos geöffnet."], a: 1, why: "try to do = versuchen, etwas zu schaffen.", tip: "try to = Anstrengung." },
            { label: "try + gerund", type: "mc", q: "„Try opening the window.“ bedeutet:", options: ["Versuche, das Fenster zu öffnen.", "Probiere aus, ob das Öffnen hilft.", "Öffne das Fenster nicht."], a: 1, why: "try + Gerund = etwas ausprobieren, um zu sehen, ob es hilft.", tip: "try -ing = Experiment." }
          ]
        }
      ]
    },

    {
      id: "modals", no: "07", code: "M", tone: "coral", short: "Modals",
      title: "Modals & Substitutes", kicker: "Grammar",
      h1: 'Modals – <span class="grad">müssen, dürfen, können</span>',
      desc: "must, have to, can, be able to, may, be allowed to – inklusive Vergangenheit.",
      lead: "Modalverben sind kleine Wörter mit großer Wirkung: Sie verändern, wie stark eine Aussage ist. Schwierig wird es, wenn du sie in andere Zeiten bringst – denn must, can und may haben keine eigenen Vergangenheitsformen. Dann brauchst du Ersatzformen wie had to, was able to oder was allowed to.",
      rules: [
        { tag: "Müssen", title: "must vs have to", text: "<b>must</b>: subjektive Pflicht oder starke Empfehlung. <b>have to</b>: äußere Pflicht (Regel, Gesetz). Vergangenheit immer <b>had to</b>.", mini: "I must call Mum. / I have to wear a uniform." },
        { tag: "Nicht müssen", title: "mustn't ≠ don't have to", text: "<b>mustn't</b> = Verbot. <b>don't have to</b> = nicht nötig. Das ist ein klassischer Punkte-Killer.", mini: "You mustn't smoke. / You don't have to hurry." },
        { tag: "Können", title: "can / could / be able to", text: "Gegenwart: can. Vergangenheit: could. Zukunft und nach anderen Modalverben: <b>will be able to</b>.", mini: "I could swim at five. / I'll be able to drive." },
        { tag: "Dürfen", title: "may / be allowed to", text: "Erlaubnis: may (formell) oder be allowed to. Vergangenheit: <b>was/were allowed to</b>.", mini: "May I come in? / We weren't allowed to go." }
      ],
      trick: { icon: "!", title: "mustn't oder don't have to?", text: "Frag dich: Ist es <b>verboten</b> oder nur <b>nicht nötig</b>? Verbot → mustn't. Nicht nötig → don't have to / needn't. „You mustn't do the dishes“ klingt, als wäre Geschirrspülen streng verboten – du meinst aber „du musst nicht“. Genau hier verlieren viele Punkte." },
      mistakes: [
        { bad: "I must not to go.", good: "I must not go.", why: "Nach Modalverben steht der Infinitiv ohne to." },
        { bad: "Next year I will can drive.", good: "Next year I will be able to drive.", why: "Zwei Modalverben gehen nicht – can wird zu be able to." },
        { bad: "He musted work late.", good: "He had to work late.", why: "must hat keine Vergangenheitsform – Ersatz: had to." }
      ],
      merke: "mustn't = Verbot, don't have to = nicht nötig. Vergangenheit: had to, could, was allowed to. Zukunft: will be able to.",
      sets: [
        {
          id: "waehlen", title: "Das richtige Modal", sub: "Wähle die passende Form.", items: [
            { label: "Verbot", type: "mc", q: "You ___ smoke here. It's forbidden.", options: ["mustn't", "don't have to", "needn't"], a: 0, why: "Verbot → mustn't.", tip: "forbidden = verboten." },
            { label: "Nicht nötig", type: "mc", q: "You ___ hurry – we have plenty of time.", options: ["mustn't", "don't have to", "can't"], a: 1, why: "Es ist nicht nötig → don't have to.", tip: "plenty of time = genug Zeit." },
            { label: "Vergangenheit von can", type: "mc", q: "When I was five, I ___ swim.", options: ["can't", "couldn't", "mustn't"], a: 1, why: "Fähigkeit in der Vergangenheit → could/couldn't.", tip: "can → could." },
            { label: "Zukunft von can", type: "mc", q: "Next year I ___ drive a car.", options: ["can", "will can", "will be able to"], a: 2, why: "Zukunft: will be able to. „will can“ gibt es nicht.", tip: "can → be able to." },
            { label: "Vergangenheit von must", type: "mc", q: "At my old school we ___ wear a uniform.", options: ["must", "had to", "have to"], a: 1, why: "Äußere Pflicht in der Vergangenheit → had to.", tip: "must → had to." },
            { label: "Ratschlag", type: "mc", q: "You ___ see a doctor. You look ill.", options: ["should", "mustn't", "needn't"], a: 0, why: "Ratschlag → should.", tip: "should = sollte." },
            { label: "Erlaubnis", type: "mc", q: "___ I open the window?", options: ["May", "Must", "Should"], a: 0, why: "Höfliche Erlaubnisfrage → May I …?", tip: "May I …? = Darf ich …?" },
            { label: "Vermutung", type: "mc", q: "She ___ be at home – the light is on.", options: ["can't", "must", "needn't"], a: 1, why: "Logische Schlussfolgerung: Sie muss zu Hause sein → must.", tip: "must kann auch „sicher“ bedeuten." },
            { label: "Erlaubnis", type: "mc", q: "Students ___ use their phones in class.", options: ["aren't allowed to", "don't have to", "needn't"], a: 0, why: "Es ist nicht erlaubt → aren't allowed to.", tip: "allowed to = dürfen." }
          ]
        },
        {
          id: "ersatz", title: "Ersatzformen", sub: "Setze die richtige Ersatzform ein.", items: [
            { label: "don't have to", type: "fill", q: "You ___ (not/have to) do the dishes. I'll do them.", a: ["don't have to", "do not have to"], ph: "don't have to", why: "Nicht nötig in der Gegenwart → don't have to.", tip: "you → don't." },
            { label: "had to", type: "fill", q: "We ___ (have to) leave early yesterday.", a: ["had to"], ph: "had to", why: "Vergangenheit von have to → had to.", tip: "yesterday → had to." },
            { label: "could", type: "fill", q: "He ___ (can) play the piano when he was six.", a: ["could"], ph: "could", why: "Fähigkeit in der Vergangenheit → could.", tip: "can → could." },
            { label: "be able to", type: "fill", q: "I hope I ___ (can) come to your party tomorrow.", a: ["can", "will be able to"], ph: "can / will be able to", why: "Gegenwart/Zukunft: can oder will be able to.", tip: "hope I can …" },
            { label: "be allowed to", type: "fill", q: "In Britain you ___ (not/be allowed to) drive on the right.", a: ["aren't allowed to", "are not allowed to"], ph: "aren't allowed to", why: "Erlaubnis verneint → aren't allowed to.", tip: "you → aren't." },
            { label: "doesn't have to", type: "fill", q: "She ___ (not/have to) work on Sundays.", a: ["doesn't have to", "does not have to"], ph: "doesn't have to", why: "She → doesn't have to.", tip: "3. Person Singular: doesn't." },
            { label: "had to", type: "fill", q: "We ___ (must) tidy our room before we went out.", a: ["had to"], ph: "had to", why: "must in der Vergangenheit → had to.", tip: "before we went out = past." },
            { label: "mustn't", type: "fill", q: "You ___ (not/must) touch the hot stove.", a: ["mustn't", "must not"], ph: "mustn't", why: "Verbot → mustn't.", tip: "hot stove = gefährlich." }
          ]
        },
        {
          id: "bedeutung", title: "Bedeutung checken", sub: "Was heißt das genau?", items: [
            { label: "mustn't", type: "mc", q: "„You mustn't go.“ bedeutet:", options: ["Du musst nicht gehen.", "Es ist verboten zu gehen.", "Du solltest gehen."], a: 1, why: "mustn't = Verbot.", tip: "mustn't = nicht dürfen." },
            { label: "don't have to", type: "mc", q: "„You don't have to go.“ bedeutet:", options: ["Es ist verboten zu gehen.", "Du musst nicht gehen.", "Du musst gehen."], a: 1, why: "don't have to = nicht nötig.", tip: "don't have to = nicht müssen." },
            { label: "could", type: "mc", q: "„He could swim.“ bedeutet:", options: ["Er konnte schwimmen.", "Er durfte schwimmen.", "Er muss schwimmen."], a: 0, why: "could = Fähigkeit in der Vergangenheit.", tip: "could = konnte." },
            { label: "may", type: "mc", q: "„May I come in?“ bedeutet:", options: ["Bin ich fähig, hineinzukommen?", "Habe ich die Erlaubnis hineinzukommen?", "Muss ich hineinkommen?"], a: 1, why: "may fragt nach Erlaubnis.", tip: "May I …? = Darf ich …?" },
            { label: "must (Vermutung)", type: "mc", q: "„She must be tired.“ bedeutet:", options: ["Sie ist gezwungen, müde zu sein.", "Ich bin sicher, dass sie müde ist.", "Sie darf müde sein."], a: 1, why: "must kann eine sichere Vermutung ausdrücken.", tip: "must = sicher sein." },
            { label: "needn't", type: "mc", q: "„You needn't worry.“ bedeutet:", options: ["Du darfst nicht sorgen.", "Es ist nicht nötig, sich zu sorgen.", "Du solltest dir Sorgen machen."], a: 1, why: "needn't = nicht nötig.", tip: "needn't = nicht brauchen." }
          ]
        }
      ]
    },

    {
      id: "wordorder", no: "08", code: "WO", tone: "ink", short: "Word Order",
      title: "Word Order & Questions", kicker: "Grammar",
      h1: 'Word Order – <span class="grad">Satzbau, Fragen, Question Tags</span>',
      desc: "SVOMPT, Adverbien, indirekte Fragen und question tags.",
      lead: "Englische Sätze haben eine feste Reihenfolge. Wenn du sie einmal verinnerlicht hast, klingt dein Englisch sofort natürlicher. Die Grundregel heißt <b>SVOMPT</b>: Subjekt – Verb – Objekt – Art und Weise – Ort – Zeit. Bei Fragen kommt der Operator nach vorne, bei question tags wird das Gegenteil angehängt.",
      rules: [
        { tag: "SVOMPT", title: "Die Grundreihenfolge", text: "Subjekt, Verb, Objekt, <b>M</b>anner (wie?), <b>P</b>lace (wo?), <b>T</b>ime (wann?). Die Zeit steht meist am Ende.", mini: "She reads the book quietly in her room every evening." },
        { tag: "Adverbien", title: "Häufigkeit vor dem Vollverb", text: "always, usually, often, sometimes, never stehen <b>vor</b> dem Vollverb, aber <b>nach</b> einer Form von be.", mini: "I often go. / She is always late." },
        { tag: "Fragen", title: "Operator nach vorne", text: "Bei Fragen kommt do/does/did, have/has, will oder can vor das Subjekt. Bei W-Fragen: Fragewort + Operator + Subjekt + Verb.", mini: "Where did you go? / Why is she crying?" },
        { tag: "Question tags", title: "Das Gegenteil anhängen", text: "Aussage positiv → Tag negativ, Aussage negativ → Tag positiv. Im Tag steht dieselbe Zeit und dasselbe Hilfsverb.", mini: "You're coming, aren't you? / She can't swim, can she?" }
      ],
      trick: { icon: "↔", title: "Die Deutsche-Falle", text: "Deutsch erlaubt „Gestern bin ich ins Kino gegangen“ – Englisch nicht. Die Zeit steht im Englischen fast immer am Ende: <i>I went to the cinema yesterday.</i> Und Häufigkeitsadverbien nicht ans Satzende: <i>I often go</i>, nicht <i>I go often</i>." },
      mistakes: [
        { bad: "I go often to the cinema.", good: "I often go to the cinema.", why: "Häufigkeitsadverbien stehen vor dem Vollverb." },
        { bad: "Where you have been?", good: "Where have you been?", why: "In Fragen steht das Hilfsverb vor dem Subjekt." },
        { bad: "He doesn't likes coffee.", good: "He doesn't like coffee.", why: "Nach doesn't steht der Infinitiv ohne -s." }
      ],
      merke: "SVOMPT: Subjekt – Verb – Objekt – Art – Ort – Zeit. Häufigkeitsadverb vor dem Vollverb. Fragen: Operator vor Subjekt. Tags: Gegenteil.",
      sets: [
        {
          id: "satzbau", title: "Sätze bauen", sub: "Tippe die Wörter in die richtige Reihenfolge.", items: [
            { label: "SVOMPT", type: "order", q: "Bringe die Wörter in die richtige Reihenfolge.", tokens: ["I", "have", "never", "been", "to", "London"], a: ["I", "have", "never", "been", "to", "London"], why: "never steht nach have und vor dem Partizip.", tip: "have + never + been." },
            { label: "Adverbposition", type: "order", q: "Bringe die Wörter in die richtige Reihenfolge.", tokens: ["She", "usually", "goes", "to", "school", "by", "bus"], a: ["She", "usually", "goes", "to", "school", "by", "bus"], why: "usually steht vor dem Vollverb goes.", tip: "Subjekt + Häufigkeitsadverb + Verb." },
            { label: "Zeit am Ende", type: "order", q: "Bringe die Wörter in die richtige Reihenfolge.", tokens: ["We", "went", "to", "the", "cinema", "yesterday"], a: ["We", "went", "to", "the", "cinema", "yesterday"], why: "Die Zeit steht am Ende: yesterday.", tip: "Ort vor Zeit." },
            { label: "Verneinung", type: "order", q: "Bringe die Wörter in die richtige Reihenfolge.", tokens: ["He", "doesn't", "like", "spicy", "food"], a: ["He", "doesn't", "like", "spicy", "food"], why: "Nach doesn't steht der Infinitiv like.", tip: "doesn't + Infinitiv." },
            { label: "SVOMPT", type: "order", q: "Bringe die Wörter in die richtige Reihenfolge.", tokens: ["My", "sister", "is", "reading", "a", "book", "in", "her", "room"], a: ["My", "sister", "is", "reading", "a", "book", "in", "her", "room"], why: "Ort in her room steht nach dem Objekt.", tip: "Objekt vor Ort." },
            { label: "Present perfect", type: "order", q: "Bringe die Wörter in die richtige Reihenfolge.", tokens: ["They", "have", "lived", "in", "Bristol", "since", "2019"], a: ["They", "have", "lived", "in", "Bristol", "since", "2019"], why: "since 2019 steht am Ende.", tip: "have lived … since." }
          ]
        },
        {
          id: "fragen", title: "Fragen bilden", sub: "Baue die Frage in der richtigen Reihenfolge.", items: [
            { label: "Ja/Nein-Frage", type: "order", q: "Bilde die Frage.", tokens: ["Did", "you", "see", "the", "film", "last", "night"], a: ["Did", "you", "see", "the", "film", "last", "night"], why: "Did + Subjekt + Infinitiv. Das -ed wandert zu did.", tip: "Did you see …?" },
            { label: "W-Frage", type: "order", q: "Bilde die Frage.", tokens: ["Where", "do", "you", "live"], a: ["Where", "do", "you", "live"], why: "Fragewort + do + Subjekt + Infinitiv.", tip: "Where do you …?" },
            { label: "W-Frage", type: "order", q: "Bilde die Frage.", tokens: ["What", "time", "does", "the", "train", "leave"], a: ["What", "time", "does", "the", "train", "leave"], why: "does + Subjekt + Infinitiv.", tip: "What time does …?" },
            { label: "W-Frage", type: "order", q: "Bilde die Frage.", tokens: ["Why", "did", "she", "leave"], a: ["Why", "did", "she", "leave"], why: "Why + did + Subjekt + Infinitiv.", tip: "Why did she …?" },
            { label: "Ja/Nein-Frage", type: "order", q: "Bilde die Frage.", tokens: ["Have", "you", "finished", "your", "homework"], a: ["Have", "you", "finished", "your", "homework"], why: "Have + Subjekt + past participle.", tip: "Have you finished …?" },
            { label: "Subjektfrage", type: "order", q: "Bilde die Frage.", tokens: ["Who", "wrote", "this", "book"], a: ["Who", "wrote", "this", "book"], why: "Wenn who das Subjekt ist, gibt es kein do: Who wrote …?", tip: "who + Verb, kein did." }
          ]
        },
        {
          id: "tags", title: "Question Tags", sub: "Ergänze den passenden question tag.", items: [
            { label: "be", type: "fill", q: "You are coming, ___?", a: ["aren't you"], ph: "aren't you", why: "are → aren't, you bleibt you.", tip: "Positiv → negativer Tag." },
            { label: "does", type: "fill", q: "She doesn't like coffee, ___?", a: ["does she"], ph: "does she", why: "Negativ → positiver Tag mit does.", tip: "doesn't → does." },
            { label: "did", type: "fill", q: "They went home, ___?", a: ["didn't they"], ph: "didn't they", why: "went (simple past) → didn't they.", tip: "Simple past → didn't." },
            { label: "shall", type: "fill", q: "Let's go, ___?", a: ["shall we"], ph: "shall we", why: "Nach Let's steht immer shall we.", tip: "Let's … , shall we?" },
            { label: "am", type: "fill", q: "I'm late, ___?", a: ["aren't I"], ph: "aren't I", why: "I am → aren't I (nicht „amn't I“).", tip: "Sonderfall: aren't I." },
            { label: "can", type: "fill", q: "He can swim, ___?", a: ["can't he"], ph: "can't he", why: "can → can't, he bleibt he.", tip: "Positiv → negativ." },
            { label: "have", type: "fill", q: "We haven't met before, ___?", a: ["have we"], ph: "have we", why: "haven't → have.", tip: "Negativ → positiv." },
            { label: "did (nobody)", type: "fill", q: "Nobody called, ___?", a: ["did they"], ph: "did they", why: "Nobody ist verneinend → positiver Tag mit they.", tip: "nobody → they." }
          ]
        }
      ]
    }
  ];

  /* ---------------- Vokabeln ---------------- */

  window.__EN_VOCAB = [
    {
      id: "environment", title: "Environment", kicker: "Our planet", tone: "lime",
      desc: "Klima, Energie und Umweltschutz – das Wortfeld für Diskussionen und Texte.",
      words: [
        { en: "climate change", de: "der Klimawandel", ex: "Climate change is one of the biggest challenges of our time." },
        { en: "renewable energy", de: "erneuerbare Energie", ex: "Wind and solar power are renewable energy sources." },
        { en: "fossil fuels", de: "fossile Brennstoffe", ex: "Burning fossil fuels releases a lot of CO₂." },
        { en: "pollution", de: "die Umweltverschmutzung", ex: "Air pollution is a serious problem in many cities." },
        { en: "waste", de: "der Abfall", ex: "We should produce less waste and recycle more." },
        { en: "to recycle", de: "recyceln", ex: "The school recycles paper and plastic." },
        { en: "endangered species", de: "bedrohte Arten", ex: "The giant panda is no longer an endangered species." },
        { en: "deforestation", de: "die Abholzung", ex: "Deforestation destroys the homes of many animals." },
        { en: "greenhouse gas", de: "das Treibhausgas", ex: "Carbon dioxide is the most common greenhouse gas." },
        { en: "sustainable", de: "nachhaltig", ex: "We need sustainable solutions, not quick fixes." },
        { en: "drought", de: "die Dürre", ex: "The drought lasted for months and destroyed the harvest." },
        { en: "flood", de: "die Überschwemmung", ex: "Heavy rain caused a flood in the village." }
      ]
    },
    {
      id: "media", title: "Media & Technology", kicker: "Digital life", tone: "blue",
      desc: "Social media, fake news und Bildschirmzeit – sprich über deine digitale Welt.",
      words: [
        { en: "social media", de: "soziale Medien", ex: "Many teenagers spend hours on social media every day." },
        { en: "to post", de: "posten, veröffentlichen", ex: "She posted a photo of her holiday." },
        { en: "follower", de: "der/die Follower/in", ex: "He has thousands of followers on Instagram." },
        { en: "privacy", de: "die Privatsphäre", ex: "You should protect your privacy online." },
        { en: "fake news", de: "Falschnachrichten", ex: "It is important to check whether a story is fake news." },
        { en: "screen time", de: "die Bildschirmzeit", ex: "Try to reduce your screen time before bed." },
        { en: "to go viral", de: "viral gehen", ex: "The video went viral within a few hours." },
        { en: "algorithm", de: "der Algorithmus", ex: "The algorithm decides which videos you see next." },
        { en: "cyberbullying", de: "das Cybermobbing", ex: "Cyberbullying can be just as harmful as bullying in real life." },
        { en: "to stream", de: "streamen", ex: "We stream most of our films nowadays." },
        { en: "device", de: "das Gerät", ex: "Please switch off all electronic devices during the exam." },
        { en: "to be addicted to", de: "süchtig sein nach", ex: "Some people are addicted to their smartphones." }
      ]
    },
    {
      id: "society", title: "Society & Politics", kicker: "Living together", tone: "coral",
      desc: "Demokratie, Menschenrechte und Verantwortung – Wörter für politische Texte.",
      words: [
        { en: "democracy", de: "die Demokratie", ex: "In a democracy, people elect their government." },
        { en: "election", de: "die Wahl", ex: "The next election will take place in May." },
        { en: "to vote", de: "wählen", ex: "You can vote when you are eighteen." },
        { en: "human rights", de: "die Menschenrechte", ex: "Freedom of speech is a basic human right." },
        { en: "equality", de: "die Gleichberechtigung", ex: "They fought for equality between men and women." },
        { en: "protest", de: "der Protest", ex: "Thousands of people joined the protest." },
        { en: "government", de: "die Regierung", ex: "The government announced a new law." },
        { en: "law", de: "das Gesetz", ex: "It is against the law to drive without a licence." },
        { en: "justice", de: "die Gerechtigkeit", ex: "The novel is about justice and revenge." },
        { en: "discrimination", de: "die Diskriminierung", ex: "Discrimination at work is illegal." },
        { en: "citizen", de: "der/die Bürger/in", ex: "Every citizen has the right to a fair trial." },
        { en: "responsibility", de: "die Verantwortung", ex: "We all have a responsibility to protect the environment." }
      ]
    },
    {
      id: "globalisation", title: "Globalisation & Economy", kicker: "One world", tone: "ink",
      desc: "Handel, Lieferketten und fairer Konsum – Vokabeln für globale Zusammenhänge.",
      words: [
        { en: "globalisation", de: "die Globalisierung", ex: "Globalisation has changed the way we work and shop." },
        { en: "trade", de: "der Handel", ex: "The two countries have signed a trade agreement." },
        { en: "supply chain", de: "die Lieferkette", ex: "The war disrupted global supply chains." },
        { en: "fair trade", de: "fairer Handel", ex: "Fair trade guarantees farmers a fair price." },
        { en: "consumer", de: "der/die Verbraucher/in", ex: "Consumers have the power to change the market." },
        { en: "to consume", de: "konsumieren", ex: "We consume far too much energy." },
        { en: "profit", de: "der Gewinn", ex: "The company made a huge profit last year." },
        { en: "poverty", de: "die Armut", ex: "Millions of people still live in poverty." },
        { en: "developing country", de: "das Entwicklungsland", ex: "The charity supports schools in developing countries." },
        { en: "multinational company", de: "der multinationale Konzern", ex: "Multinational companies often pay little tax." },
        { en: "cheap labour", de: "billige Arbeitskräfte", ex: "The clothes are produced using cheap labour." },
        { en: "to import", de: "importieren", ex: "Britain imports a lot of fruit from Spain." }
      ]
    },
    {
      id: "schoolwork", title: "School & Work", kicker: "Your future", tone: "lime",
      desc: "Bewerbung, Ausbildung und Arbeitswelt – für Rollenspiele und Bewerbungen.",
      words: [
        { en: "apprenticeship", de: "die Ausbildung", ex: "He started an apprenticeship as a mechanic." },
        { en: "application", de: "die Bewerbung", ex: "Send your application before the end of the month." },
        { en: "to apply for", de: "sich bewerben um", ex: "She applied for a job at a language school." },
        { en: "CV (curriculum vitae)", de: "der Lebenslauf", ex: "Your CV should be clear and well structured." },
        { en: "interview", de: "das Vorstellungsgespräch", ex: "I was really nervous before the interview." },
        { en: "qualification", de: "die Qualifikation", ex: "Good grades are not the only qualification that matters." },
        { en: "deadline", de: "die Frist", ex: "The deadline for the essay is Friday." },
        { en: "to achieve", de: "erreichen", ex: "She achieved excellent results in her exams." },
        { en: "challenge", de: "die Herausforderung", ex: "Learning a language is a challenge – but a rewarding one." },
        { en: "responsible", de: "verantwortungsvoll", ex: "A good team leader is reliable and responsible." },
        { en: "teamwork", de: "die Teamarbeit", ex: "Teamwork is important in almost every job." },
        { en: "volunteer work", de: "die Freiwilligenarbeit", ex: "Volunteer work looks good on a CV." }
      ]
    },
    {
      id: "literature", title: "Literature & Shakespeare", kicker: "Books on stage", tone: "blue",
      desc: "Drama, plot und audience – das Vokabular für Shakespeare und Buchbesprechungen.",
      words: [
        { en: "play", de: "das Theaterstück", ex: "We read a play by Shakespeare in class." },
        { en: "playwright", de: "der/die Dramatiker/in", ex: "Shakespeare is probably the most famous playwright in the world." },
        { en: "tragedy", de: "die Tragödie", ex: "Romeo and Juliet is a famous tragedy." },
        { en: "comedy", de: "die Komödie", ex: "A Midsummer Night's Dream is a comedy." },
        { en: "character", de: "die Figur", ex: "The main character has to make a difficult decision." },
        { en: "plot", de: "die Handlung", ex: "The plot is quite complicated, with many twists." },
        { en: "setting", de: "der Schauplatz", ex: "The setting of the novel is a small village in Scotland." },
        { en: "theme", de: "das Thema", ex: "Love and jealousy are the main themes of the play." },
        { en: "soliloquy", de: "der Monolog", ex: "In his soliloquy, Hamlet reveals his true feelings." },
        { en: "audience", de: "das Publikum", ex: "The audience applauded for several minutes." },
        { en: "to perform", de: "aufführen", ex: "The students performed the play in English." },
        { en: "adaptation", de: "die Bearbeitung, Verfilmung", ex: "The film is a modern adaptation of the novel." }
      ]
    }
  ];

  /* ---------------- Reading ---------------- */

  window.__EN_READING = [
    {
      id: "trees", title: "A Tree for Every Child", kicker: "Environment", level: "B1", minutes: "6 Min.",
      intro: "Eine Schülerin verändert ihre Stadt – und beweist, dass eine einzelne Idee reichen kann.",
      body: [
        "When Maya was thirteen, she noticed something odd about her neighbourhood: there were almost no trees. The streets were grey, the playground was hot in summer, and the birds had nowhere to build their nests. Most people did not seem to care. Maya did.",
        "For a school project, she researched how trees improve city life. She learned that they clean the air, provide shade and even reduce stress. She also found out that many streets had space for trees but no money to plant them. So Maya came up with a simple plan: one tree for every child in her school.",
        "At first, nobody took her seriously. The head teacher said the project was too expensive. The city council said it would take years. But Maya did not give up. She wrote letters, collected signatures and organised a charity run. Within six months, she had raised enough money for forty young trees.",
        "On a sunny Saturday in April, more than a hundred people came to help. Parents, teachers and neighbours dug holes, carried water and planted the trees together. Maya's little brother planted the first one. \"It's only forty trees,\" she said, \"but in ten years, this street will be a different place.\"",
        "Three years later, the trees are taller than Maya. The project has become a yearly event, and other schools have started similar campaigns. Maya still receives messages from students who want to know how to begin. Her advice is always the same: \"Start small. You don't need permission to care.\""
      ],
      glossary: [
        { en: "odd", de: "seltsam" },
        { en: "shade", de: "Schatten" },
        { en: "council", de: "Stadtrat, Gemeinde" },
        { en: "signature", de: "Unterschrift" },
        { en: "charity run", de: "Spendenlauf" },
        { en: "campaign", de: "Kampagne, Aktion" }
      ],
      questions: [
        { q: "What did Maya notice about her neighbourhood?", options: ["There were no schools.", "There were almost no trees.", "There were too many cars."], a: 1, why: "Im ersten Absatz heißt es: „there were almost no trees“." },
        { q: "Why did the project seem impossible at first?", options: ["The city had no space for trees.", "People thought it was too expensive.", "Maya was too young to write letters."], a: 1, why: "Der Schulleiter sagte, das Projekt sei zu teuer, und der Stadtrat meinte, es dauere Jahre." },
        { q: "How did Maya raise the money?", options: ["She sold homemade cakes.", "She organised a charity run.", "She asked her parents for money."], a: 1, why: "„She wrote letters, collected signatures and organised a charity run.“" },
        { q: "What does Maya mean by „Start small“?", options: ["Plant only small trees.", "Begin with a small idea and take one step at a time.", "Ask younger children for help."], a: 1, why: "Sie ermutigt andere, klein anzufangen – man braucht keine Erlaubnis, um sich zu kümmern." },
        { q: "Which statement is true?", options: ["The project stopped after one year.", "Other schools have copied the idea.", "Maya's brother designed the project."], a: 1, why: "„Other schools have started similar campaigns.“" }
      ]
    },
    {
      id: "phones", title: "Are You Addicted to Your Phone?", kicker: "Media", level: "B1", minutes: "7 Min.",
      intro: "Ein kurzer Artikel über Bildschirmzeit, Algorithmen und die Frage, wer hier eigentlich wen steuert.",
      body: [
        "Imagine waking up and checking your phone before you even say good morning to anyone. For many teenagers, this is completely normal. A recent study found that young people in Germany spend more than three hours a day on their smartphones – and that is only the time they actually notice.",
        "Why is it so hard to put the phone down? Part of the answer lies in the design of the apps. Social media platforms are built to keep us scrolling. Every like, comment or new video gives the brain a small reward. The algorithm learns what we enjoy and shows us more of it. Before we know it, twenty minutes have passed.",
        "But smartphones are not evil. They help us stay in contact with friends, organise our schoolwork and find information quickly. The problem begins when we lose control. Experts recommend simple rules: no phone during meals, no screen in the bedroom at night, and regular breaks without notifications.",
        "Some teenagers have started a different trend: the digital detox. For a week, they switch off their social media accounts and write down what they notice. Most of them report the same things – they sleep better, they feel calmer, and they suddenly have time for hobbies they had forgotten about.",
        "The goal is not to live without a phone. The goal is to decide when to use it, instead of letting it decide for you. That sounds simple, but it takes practice. Why not start today?"
      ],
      glossary: [
        { en: "addicted", de: "süchtig" },
        { en: "reward", de: "Belohnung" },
        { en: "to scroll", de: "scrollen, wischen" },
        { en: "notification", de: "Benachrichtigung" },
        { en: "digital detox", de: "digitale Auszeit" },
        { en: "to report", de: "berichten" }
      ],
      questions: [
        { q: "What is the article mainly about?", options: ["Why smartphones are bad for school.", "How apps keep us using our phones and how to regain control.", "How to repair a broken smartphone."], a: 1, why: "Der Text erklärt, wie Apps Aufmerksamkeit binden, und gibt Tipps für mehr Kontrolle." },
        { q: "Why do we keep scrolling?", options: ["Because screens are getting cheaper.", "Because apps are designed to reward us.", "Because phones have no off button."], a: 1, why: "Likes und neue Videos geben dem Gehirn kleine Belohnungen; der Algorithmus zeigt mehr davon." },
        { q: "Which advice is NOT mentioned?", options: ["No phone during meals.", "No screen in the bedroom at night.", "Delete all social media accounts forever."], a: 2, why: "Es geht um Pausen und Regeln, nicht um das dauerhafte Löschen aller Accounts." },
        { q: "What do most people notice during a digital detox?", options: ["They feel more stressed.", "They sleep better and feel calmer.", "They forget their friends."], a: 1, why: "Im vierten Absatz: besserer Schlaf, ruhigeres Gefühl, mehr Zeit für Hobbys." },
        { q: "What is the author's conclusion?", options: ["We should stop using phones completely.", "We should decide when to use the phone.", "Phones are only useful for school."], a: 1, why: "„The goal is to decide when to use it, instead of letting it decide for you.“" }
      ]
    },
    {
      id: "globe", title: "Shakespeare's Globe", kicker: "Literature", level: "B1", minutes: "6 Min.",
      intro: "Ein Theater ohne Dach, ein Publikum ohne Stühle – und 400 Jahre alte Geschichten, die immer noch funktionieren.",
      body: [
        "If you walk along the south bank of the Thames in London, you will see a strange round building with a wooden roof. It looks old, but it is actually a reconstruction. The original Globe Theatre was built in 1599 and destroyed by fire in 1613. The theatre you can visit today opened in 1997, only a few hundred metres from the original site.",
        "Shakespeare's theatre was very different from modern theatres. There was no roof over the yard, so the audience stood in the open air. For one penny, people could stand in front of the stage. These spectators were called \"groundlings\". Richer visitors sat in galleries around the yard. Still, everyone experienced the same play together, in daylight, with no microphones and no special effects.",
        "The stage itself was simple, but the language was not. Shakespeare wrote for people who loved words, jokes and dramatic stories. His plays are full of questions about love, power, jealousy and identity – themes that have not lost their relevance. That is probably why his works are still performed all over the world, in many different languages.",
        "Today, the Globe offers performances in the summer months, just like in Shakespeare's time. Actors perform without microphones, and the audience can stand in the yard for only five pounds. On rainy days, visitors get wet – and that is part of the experience.",
        "For students, the Globe is a reminder that theatre is not a museum piece. It is something alive, loud and sometimes uncomfortable. As one actor put it: \"Shakespeare didn't write for exams. He wrote for people.\""
      ],
      glossary: [
        { en: "reconstruction", de: "Nachbau, Rekonstruktion" },
        { en: "original", de: "ursprünglich" },
        { en: "spectator", de: "Zuschauer/in" },
        { en: "gallery", de: "Rang, Galerie" },
        { en: "relevance", de: "Bedeutung, Aktualität" },
        { en: "performance", de: "Aufführung" }
      ],
      questions: [
        { q: "What happened to the original Globe Theatre?", options: ["It was moved to another city.", "It was destroyed by fire in 1613.", "It was rebuilt in 1599."], a: 1, why: "Der Originalbau brannte 1613 ab; das heutige Gebäude ist ein Nachbau von 1997." },
        { q: "Who were the \"groundlings\"?", options: ["Actors who played the main roles.", "Spectators who stood in front of the stage.", "Rich visitors in the galleries."], a: 1, why: "Für einen Penny standen sie im Innenhof vor der Bühne." },
        { q: "Why are Shakespeare's plays still popular?", options: ["Because they are easy to understand.", "Because their themes are still relevant.", "Because they were written for exams."], a: 1, why: "Liebe, Macht, Eifersucht und Identität sind bis heute relevante Themen." },
        { q: "What is special about performances at the Globe today?", options: ["They use modern special effects.", "Actors perform without microphones.", "The audience sits in comfortable chairs."], a: 1, why: "Die Schauspieler spielen ohne Mikrofone, und das Publikum kann im Hof stehen." },
        { q: "What does the actor's quote suggest?", options: ["Shakespeare wrote mainly for students.", "Shakespeare wrote for real people and real emotions.", "Shakespeare is only interesting for actors."], a: 1, why: "„He wrote for people“ – für echte Menschen, nicht für Prüfungen." }
      ]
    },
    {
      id: "fairtrade", title: "The Power of Fair Trade", kicker: "Globalisation", level: "B1", minutes: "7 Min.",
      intro: "Was steckt wirklich hinter einem Fairtrade-Siegel – und kann eine Tafel Schokolade die Welt verändern?",
      body: [
        "Most of us enjoy chocolate without thinking about where it comes from. But the cocoa in a chocolate bar often travels thousands of kilometres before it reaches a supermarket. In countries like Ghana and Ivory Coast, millions of small farmers grow cocoa. Many of them earn very little, even though the global chocolate market is worth billions.",
        "Fair trade tries to change this. Farmers who join a fair trade cooperative receive a minimum price for their cocoa. If the world market price is higher, they get more. In addition, they receive a premium – extra money that the community can invest in schools, clean water or medical care.",
        "The system is not perfect. Critics point out that certifications cost money and that some large companies use fair trade labels for marketing without changing much. They also argue that the premium is often too small to make a real difference. Supporters answer that fair trade is not a magic solution, but it gives farmers more stability and a voice.",
        "For consumers, the choice is simple – and complicated at the same time. A fair trade chocolate bar may cost more than a conventional one. But the extra money can mean that a child goes to school instead of working on a farm. Every purchase is a small decision about the kind of world we want.",
        "So the next time you buy chocolate, look at the label. It will not save the world by itself. But it is a vote for a fairer system – one bar at a time."
      ],
      glossary: [
        { en: "cocoa", de: "Kakao" },
        { en: "cooperative", de: "Genossenschaft" },
        { en: "premium", de: "Aufschlag, Bonus" },
        { en: "critic", de: "Kritiker/in" },
        { en: "certification", de: "Zertifizierung" },
        { en: "conventional", de: "herkömmlich" }
      ],
      questions: [
        { q: "What is the main problem described in the first paragraph?", options: ["Chocolate is too expensive in Europe.", "Many cocoa farmers earn very little.", "People do not like chocolate anymore."], a: 1, why: "Die Bauern verdienen wenig, obwohl der weltweite Schokoladenmarkt Milliarden wert ist." },
        { q: "How does fair trade support farmers?", options: ["It guarantees a minimum price and a premium.", "It buys all their land.", "It pays for their flights to Europe."], a: 0, why: "Mindestpreis plus Premium für die Gemeinde." },
        { q: "What do critics say?", options: ["Fair trade makes chocolate taste worse.", "Certification costs money and some labels are mostly marketing.", "Farmers should stop growing cocoa."], a: 1, why: "Kritiker bemängeln Kosten und Marketing; der Premium sei oft zu klein." },
        { q: "What can the premium be used for?", options: ["Only for new machines.", "Schools, clean water or medical care.", "Higher salaries for supermarket managers."], a: 1, why: "Der Text nennt Schulen, sauberes Wasser und medizinische Versorgung." },
        { q: "What is the author's attitude towards fair trade?", options: ["Completely negative.", "Cautiously positive.", "Completely uninterested."], a: 1, why: "Der Text nennt Grenzen, sieht aber einen sinnvollen Beitrag: „a vote for a fairer system“." }
      ]
    }
  ];

  /* ---------------- Listening ---------------- */

  window.__EN_LISTENING = [
    {
      id: "london-trip", title: "A School Trip to London", kicker: "Dialogue", level: "B1", minutes: "4 Min.",
      intro: "Zwei Schülerinnen sprechen über ihre bevorstehende Klassenfahrt. Hör zu und beantworte die Fragen.",
      script: [
        { who: "Mia", text: "Hey Ben, are you looking forward to the London trip next month?" },
        { who: "Ben", text: "Definitely! I've never been to London before. I just hope the weather will be okay." },
        { who: "Mia", text: "Don't worry, we'll be inside most of the time. Mrs Carter has already planned the museum visits." },
        { who: "Ben", text: "Which museum are we going to first?" },
        { who: "Mia", text: "The Natural History Museum on Tuesday morning. After that, we're going to the Globe Theatre." },
        { who: "Ben", text: "The Globe? Isn't that the Shakespeare place? I'm not sure I'll understand anything." },
        { who: "Mia", text: "They're doing a special workshop for schools. We'll act out a scene from A Midsummer Night's Dream. It's supposed to be really fun." },
        { who: "Ben", text: "Okay, that sounds better than just sitting and watching. What about free time?" },
        { who: "Mia", text: "On Wednesday afternoon we can go shopping in Covent Garden. But we have to stay in groups of at least three." },
        { who: "Ben", text: "Perfect. I need to buy a present for my little sister. She's crazy about London souvenirs." }
      ],
      questions: [
        { q: "Where are they going first?", options: ["To the Globe Theatre", "To the Natural History Museum", "To Covent Garden"], a: 1, why: "Mia sagt: „The Natural History Museum on Tuesday morning.“" },
        { q: "What is special about the Globe visit?", options: ["They will act out a scene.", "They will meet a famous actor.", "They will watch a film."], a: 0, why: "Es gibt einen Workshop, in dem sie eine Szene aus A Midsummer Night's Dream spielen." },
        { q: "What rule applies during free time?", options: ["They must stay with a teacher.", "They must stay in groups of at least three.", "They must be back at the hotel by three."], a: 1, why: "„We have to stay in groups of at least three.“" },
        { q: "Why does Ben want to go shopping?", options: ["He needs new shoes.", "He wants a present for his sister.", "He lost his bag."], a: 1, why: "Er möchte ein Geschenk für seine kleine Schwester kaufen." }
      ]
    },
    {
      id: "plastic", title: "The Plastic-Free Challenge", kicker: "Monologue", level: "B1", minutes: "4 Min.",
      intro: "Eine Schülerin berichtet, was passiert ist, als sie eine Woche lang auf Plastik verzichten wollte.",
      script: [
        { who: "Narrator", text: "Last month, our biology teacher gave us a challenge: try to live without single-use plastic for one week. I thought it would be easy. I was wrong." },
        { who: "Narrator", text: "On the first morning, I realised that my toothpaste came in a plastic tube, my breakfast cereal was in a plastic bag, and even my school folder was made of plastic. I stood in the kitchen and didn't know where to start." },
        { who: "Narrator", text: "So I made a plan. I bought a bamboo toothbrush, used a glass bottle for water, and took my own lunch box to school. The first two days were frustrating. I kept forgetting things and had to say no to snacks that came in plastic packaging." },
        { who: "Narrator", text: "But something changed on day three. I started to notice how much plastic we throw away without thinking. In our classroom alone, we filled a whole bin with wrappers in one morning." },
        { who: "Narrator", text: "At the end of the week, I hadn't become perfect. I still used some plastic. But I had learned that small decisions matter. Now I always carry a reusable bottle – and I've convinced three friends to do the same." }
      ],
      questions: [
        { q: "What was the challenge?", options: ["To live without plastic for a week.", "To collect plastic for a week.", "To write an essay about plastic."], a: 0, why: "Es ging um eine Woche ohne Einwegplastik." },
        { q: "How did she feel on the first morning?", options: ["Excited and confident.", "Overwhelmed and unsure where to start.", "Angry at her teacher."], a: 1, why: "„I stood in the kitchen and didn't know where to start.“" },
        { q: "What changed on day three?", options: ["She gave up.", "She noticed how much plastic is thrown away.", "She bought new plastic products."], a: 1, why: "Sie begann zu bemerken, wie viel Plastik gedankenlos weggeworfen wird." },
        { q: "What is her conclusion?", options: ["Only perfect solutions help.", "Small decisions matter.", "The challenge was impossible."], a: 1, why: "„I had learned that small decisions matter.“" }
      ]
    },
    {
      id: "author", title: "An Interview with a Young Author", kicker: "Interview", level: "B1+", minutes: "5 Min.",
      intro: "Eine 16-jährige Autorin spricht über ihr erstes Buch, Inspiration und den Umgang mit Kritik.",
      script: [
        { who: "Interviewer", text: "Lily, you published your first novel at sixteen. How did that happen?" },
        { who: "Lily", text: "I started writing stories when I was eleven, mostly for myself. Two years ago, I joined a writing club at school. My teacher read one of my short stories and encouraged me to turn it into a novel." },
        { who: "Interviewer", text: "What is the book about?" },
        { who: "Lily", text: "It's about a girl who moves to a new town and discovers an old library that only appears at night. It sounds fantastical, but it's really about loneliness and friendship." },
        { who: "Interviewer", text: "Was it difficult to finish?" },
        { who: "Lily", text: "The first draft was easy because I was excited. The second draft was much harder. I had to cut whole scenes and rewrite the ending three times. My editor was very honest, which was sometimes painful." },
        { who: "Interviewer", text: "What advice would you give to other young writers?" },
        { who: "Lily", text: "Read a lot, write regularly, and don't wait for the perfect idea. Start with something small – a scene, a character, a question. And show your work to people you trust, even if you're nervous." }
      ],
      questions: [
        { q: "When did Lily start writing stories?", options: ["At eleven", "At thirteen", "At sixteen"], a: 0, why: "„I started writing stories when I was eleven.“" },
        { q: "What is her novel really about?", options: ["A magical library only.", "Loneliness and friendship.", "A school writing club."], a: 1, why: "Obwohl es fantastisch klingt, geht es eigentlich um Einsamkeit und Freundschaft." },
        { q: "Which part was harder?", options: ["The first draft", "The second draft", "The interview"], a: 1, why: "„The first draft was easy … The second draft was much harder.“" },
        { q: "What is her main advice?", options: ["Wait for the perfect idea.", "Read a lot and start small.", "Never show your work to anyone."], a: 1, why: "Sie rät: viel lesen, regelmäßig schreiben, klein anfangen und vertrauenswürdigen Menschen zeigen." }
      ]
    }
  ];

  /* ---------------- Writing ---------------- */

  window.__EN_WRITING = [
    {
      id: "email", title: "Informal Email", kicker: "Everyday writing", tone: "lime",
      intro: "Die informelle E-Mail ist die häufigste Schreibaufgabe der 9. Klasse. Sie braucht einen klaren Aufbau, passende Anreden und einen freundlichen Schluss.",
      structure: [
        { label: "Anrede", text: "Hi Ben, / Dear Ben, – bei Freunden informell, bei Bekannten etwas formeller. Kein „Hello“ ohne Namen." },
        { label: "Einstieg", text: "Thanks for your email. / How are you? / Sorry I haven't written for so long. – ein bis zwei Sätze, dann zum Thema." },
        { label: "Hauptteil", text: "Beantworte alle Punkte der Aufgabe. Ein Absatz pro Inhaltspunkt, mit linking words wie first, then, however, also." },
        { label: "Schluss", text: "Anyway, I have to go now. / Write back soon. / Hope to hear from you." },
        { label: "Gruß", text: "Best wishes, / Take care, / Love, + dein Name. Kein „Yours sincerely“ bei Freunden." }
      ],
      phrases: [
        { en: "Thanks for your email.", de: "Danke für deine E-Mail." },
        { en: "It was great to hear from you.", de: "Es war schön, von dir zu hören." },
        { en: "Guess what happened!", de: "Rate mal, was passiert ist!" },
        { en: "By the way, …", de: "Übrigens …" },
        { en: "I'm really looking forward to …", de: "Ich freue mich wirklich auf …" },
        { en: "Write back soon!", de: "Schreib bald zurück!" },
        { en: "Take care,", de: "Pass auf dich auf," },
        { en: "Best wishes,", de: "Liebe Grüße," }
      ],
      model: {
        title: "Model: A reply to a friend",
        text: "Hi Ben,\n\nThanks for your email – it was great to hear from you. I'm glad you enjoyed your holidays.\n\nGuess what happened last week! My class went on a trip to the science museum. We built small robots and programmed them to follow a line. At first, mine didn't work at all, but in the end it was the fastest robot in the group.\n\nBy the way, are you free next Saturday? A few friends are coming over to watch a film. You're welcome to join us.\n\nAnyway, I have to go now – homework is waiting. Write back soon!\n\nTake care,\nAlex"
      },
      checklist: [
        "Ich habe alle Inhaltspunkte der Aufgabe beantwortet.",
        "Ich habe eine passende Anrede und einen passenden Gruß.",
        "Ich habe Absätze gebildet.",
        "Ich habe linking words benutzt (first, then, however, also).",
        "Ich habe die Zeitform passend gewählt.",
        "Ich habe den Text auf Rechtschreibung und Großschreibung geprüft."
      ],
      task: {
        prompt: "Your English friend Sam wants to know about your last school trip. Write an email (80–120 words): say where you went, what you did and why you liked or disliked it. Ask Sam one question.",
        tips: ["Beginne mit einer passenden Anrede.", "Nutze simple past für die erzählten Ereignisse.", "Stelle am Ende eine Frage an Sam.", "Beende mit einem passenden Gruß."]
      }
    },
    {
      id: "opinion", title: "Opinion Essay / Comment", kicker: "Argumentative writing", tone: "coral",
      intro: "Bei einer Meinungsäußerung zählt nicht nur deine Meinung, sondern wie du sie begründest. Ein klarer Aufbau mit Pro- und Contra-Argumenten wirkt sofort überzeugender.",
      structure: [
        { label: "Einleitung", text: "Nenne das Thema und deine Position. Hook: eine Frage, eine Zahl oder eine kurze Situation." },
        { label: "Argument 1", text: "These + Begründung + Beispiel. Nutze First of all, One reason is that …" },
        { label: "Gegenargument", text: "However, some people argue that … – zeige, dass du beide Seiten kennst." },
        { label: "Argument 2 / Fazit", text: "Widerlege das Gegenargument oder stärke deine Position. All in all, I believe …" }
      ],
      phrases: [
        { en: "In my opinion, …", de: "Meiner Meinung nach …" },
        { en: "First of all, …", de: "Zunächst einmal …" },
        { en: "One reason for this is that …", de: "Ein Grund dafür ist, dass …" },
        { en: "For example, …", de: "Zum Beispiel …" },
        { en: "However, some people argue that …", de: "Allerdings argumentieren manche, dass …" },
        { en: "On the other hand, …", de: "Andererseits …" },
        { en: "All in all, …", de: "Alles in allem …" },
        { en: "That is why I believe that …", de: "Deshalb bin ich der Meinung, dass …" }
      ],
      model: {
        title: "Model: Should schools ban smartphones?",
        text: "Should schools ban smartphones completely? This question is discussed in many countries, and opinions are divided.\n\nFirst of all, smartphones can be a serious distraction. Studies show that students who use their phones during lessons remember less information. In addition, phones can lead to cyberbullying during breaks.\n\nHowever, some people argue that smartphones are useful learning tools. Students can look up words, use apps for revision and stay in contact with their parents in emergencies.\n\nAll in all, I believe that a complete ban is not the right solution. Schools should have clear rules: no phones during lessons, but limited use for research and emergencies. This way, students learn to use technology responsibly."
      },
      checklist: [
        "Meine Position ist in der Einleitung klar erkennbar.",
        "Jedes Argument hat eine Begründung und ein Beispiel.",
        "Ich habe mindestens ein Gegenargument genannt.",
        "Ich habe linking words benutzt (first of all, however, in addition, all in all).",
        "Ich habe im Fazit meine Meinung zusammengefasst.",
        "Ich habe den Text auf Wiederholungen geprüft."
      ],
      task: {
        prompt: "Your school is thinking about banning smartphones during breaks. Write a comment (120–160 words) for the school magazine. State your opinion and give two reasons. Mention one counter-argument.",
        tips: ["Beginne mit einer Frage oder einer kurzen Situation.", "Nutze pro Absatz ein Argument.", "Beende mit einer klaren Empfehlung."]
      }
    },
    {
      id: "summary", title: "Summary", kicker: "Analysing texts", tone: "blue",
      intro: "Eine Zusammenfassung gibt den Inhalt eines Textes in eigenen Worten wieder – kurz, sachlich und ohne eigene Meinung. In der 9. Klasse ist das eine typische Aufgabe zu Sachtexten und Geschichten.",
      structure: [
        { label: "Einleitungssatz", text: "Titel, Textsorte, Autor/in (falls bekannt), Thema – in einem Satz. The text … by … deals with …" },
        { label: "Hauptteil", text: "Wichtige Aussagen in der Reihenfolge des Textes. Keine Details, keine Zitate, keine Beispiele, die nicht nötig sind." },
        { label: "Sprache", text: "Präsens, sachlich, eigene Worte, keine Ich-Aussagen. Verbinde mit first, then, finally." },
        { label: "Schluss", text: "Ein Satz zum Ergebnis oder zur Aussage des Textes – ohne eigene Bewertung." }
      ],
      phrases: [
        { en: "The text deals with …", de: "Der Text behandelt …" },
        { en: "The author points out that …", de: "Die Autorin weist darauf hin, dass …" },
        { en: "First, the text explains …", de: "Zuerst erklärt der Text …" },
        { en: "Then it describes …", de: "Dann beschreibt er …" },
        { en: "Finally, the author concludes that …", de: "Schließlich schließt die Autorin, dass …" },
        { en: "All in all, the text shows that …", de: "Insgesamt zeigt der Text, dass …" }
      ],
      model: {
        title: "Model: Summary of „Are You Addicted to Your Phone?“",
        text: "The article „Are You Addicted to Your Phone?“ deals with the influence of smartphones on young people. First, the author explains that teenagers spend several hours a day on their phones. She points out that apps are designed to keep users scrolling by giving them small rewards. Then the text describes the positive sides of smartphones, such as staying in contact and finding information. However, it also warns that users can lose control. Finally, the author presents the idea of a digital detox and concludes that people should decide themselves when to use their phones instead of being controlled by them."
      },
      checklist: [
        "Ich habe Titel, Textsorte und Thema im Einleitungssatz genannt.",
        "Ich habe die wichtigsten Aussagen in der richtigen Reihenfolge wiedergegeben.",
        "Ich habe eigene Worte benutzt und nicht abgeschrieben.",
        "Ich habe keine eigene Meinung eingebaut.",
        "Ich habe Präsens verwendet.",
        "Ich habe den Text auf Kürze geprüft (ca. ein Drittel des Originals)."
      ],
      task: {
        prompt: "Summarise the text „The Power of Fair Trade“ (approx. 80–100 words). Use your own words and do not include your opinion.",
        tips: ["Beginne mit The text … deals with …", "Nenne nur die wichtigsten Punkte.", "Verwende linking words: first, then, finally."]
      }
    },
    {
      id: "mediation", title: "Mediation", kicker: "Sprachmittlung", tone: "ink",
      intro: "Bei einer Mediation gibst du Informationen aus einem deutschen Text auf Englisch weiter – nicht Wort für Wort, sondern situationsgerecht. Adressat, Anlass und Textsorte bestimmen den Ton.",
      structure: [
        { label: "Situationsanalyse", text: "Wer schreibt an wen? Warum? Formell oder informell? Notiere dir Adressat und Ziel." },
        { label: "Informationen auswählen", text: "Markiere nur die Informationen, die für die Situation wichtig sind. Lasse Nebensächliches weg." },
        { label: "Strukturieren", text: "Ordne die Informationen logisch. Nutze Absätze und linking words." },
        { label: "Formulieren", text: "Eigene Worte, passende Anrede, passender Schluss. Keine wörtliche Übersetzung." }
      ],
      phrases: [
        { en: "I'm writing to tell you about …", de: "Ich schreibe dir, um dir von … zu erzählen." },
        { en: "According to the article, …", de: "Laut dem Artikel …" },
        { en: "The most important point is that …", de: "Der wichtigste Punkt ist, dass …" },
        { en: "You should also know that …", de: "Du solltest auch wissen, dass …" },
        { en: "Please let me know if you need more information.", de: "Bitte sag mir Bescheid, wenn du mehr Informationen brauchst." },
        { en: "I hope this helps.", de: "Ich hoffe, das hilft." }
      ],
      model: {
        title: "Model: Mediation – a German article for an English friend",
        text: "Hi Sam,\n\nYou asked me about the new bike-sharing system in my town, so here is what I found out.\n\nAccording to the local newspaper, there are now 200 bikes at 25 stations. You can rent a bike with an app and leave it at any station. The first thirty minutes are free; after that, you pay one euro per hour.\n\nThe system is especially useful for short trips in the city centre. However, some people complain that the bikes are often broken or parked in the wrong places.\n\nI hope this helps. Let me know if you want more details!\n\nBest wishes,\nAlex"
      },
      checklist: [
        "Ich habe Adressat, Anlass und Textsorte berücksichtigt.",
        "Ich habe nur relevante Informationen weitergegeben.",
        "Ich habe eigene Worte benutzt und nicht wörtlich übersetzt.",
        "Ich habe eine passende Anrede und einen passenden Schluss.",
        "Ich habe die Informationen logisch geordnet.",
        "Ich habe den Text auf englische Kollokationen geprüft."
      ],
      task: {
        prompt: "Your English friend wants to know about the „Fahrradstraße“ in your town. Mediate the information from a short German article for him/her (100–140 words).",
        tips: ["Überlege zuerst: informell oder formell?", "Wähle zwei bis drei Kerninformationen aus.", "Erkläre deutsche Begriffe kurz auf Englisch."]
      }
    },
    {
      id: "report", title: "Report", kicker: "School projects", tone: "coral",
      intro: "Ein Report informiert sachlich über ein Ereignis, ein Projekt oder eine Umfrage. Er ist klar gegliedert und verzichtet auf ausschmückende Sprache.",
      structure: [
        { label: "Titel", text: "Kurz und informativ: „Report on the School Charity Run“." },
        { label: "Einleitung", text: "Was, wann, wo, wer – die wichtigsten Fakten in zwei bis drei Sätzen." },
        { label: "Hauptteil", text: "Ergebnisse, Ablauf, Zahlen, Zitate. Unterüberschriften helfen." },
        { label: "Fazit / Empfehlung", text: "Was folgt daraus? Was sollte man beim nächsten Mal anders machen?" }
      ],
      phrases: [
        { en: "The aim of this report is to …", de: "Das Ziel dieses Berichts ist es, …" },
        { en: "The event took place on …", de: "Die Veranstaltung fand statt am …" },
        { en: "According to the survey, …", de: "Laut der Umfrage …" },
        { en: "Most students said that …", de: "Die meisten Schülerinnen und Schüler sagten, dass …" },
        { en: "In conclusion, …", de: "Abschließend …" },
        { en: "It is recommended that …", de: "Es wird empfohlen, dass …" }
      ],
      model: {
        title: "Model: Report on the School Charity Run",
        text: "Report on the School Charity Run\n\nThe aim of this report is to summarise the results of the charity run which took place on 12 May. More than 200 students and 15 teachers took part.\n\nEach participant ran either three or five kilometres. Sponsors paid between one and five euros per kilometre. According to the organisers, the event raised a total of 4,800 euros for a local children's hospital.\n\nMost students said that they enjoyed the event, although some complained about the hot weather. Several participants suggested starting earlier in the morning next year.\n\nIn conclusion, the charity run was a great success. It is recommended that the school organises the event again next year and provides more water stations along the route."
      },
      checklist: [
        "Der Titel ist kurz und informativ.",
        "Die Einleitung nennt die wichtigsten Fakten.",
        "Der Hauptteil ist sachlich und gut gegliedert.",
        "Ich habe Zahlen oder Ergebnisse genannt.",
        "Das Fazit enthält eine Empfehlung.",
        "Ich habe keine umgangssprachlichen Ausdrücke benutzt."
      ],
      task: {
        prompt: "Write a report for your school website about a project week at your school (120–160 words). Include the aim, activities and results, and give one recommendation.",
        tips: ["Sammle zuerst die Fakten: Wer? Was? Wann? Wo?", "Nutze Unterüberschriften oder klare Absätze.", "Bleibe sachlich – keine Werbesprache."]
      }
    }
  ];

  /* ---------------- Coach FAQ ---------------- */

  window.__EN_FAQ = [
    { id: "sincefor", keys: ["since", "for", "seit"], q: "Wann benutze ich since, wann for?", a: "<b>since</b> + Startpunkt: since 2020, since Monday. <b>for</b> + Zeitdauer: for three years, for two hours. Merke: since = seit wann, for = wie lange. Beides steht oft im present perfect.", topic: "tenses" },
    { id: "ppsp", keys: ["present perfect", "simple past", "have seen", "saw", "perfekt", "vergangenheit"], q: "Present perfect oder simple past?", a: "Klarer Vergangenheitszeitpunkt (yesterday, last week, in 2019, ago) → <b>simple past</b>. Ergebnis jetzt, bis jetzt andauernd oder Signalwörter just/already/yet/ever/never/since/for → <b>present perfect</b>. Beispiel: I saw him yesterday. / I have lost my keys (jetzt weg).", topic: "tenses" },
    { id: "pastperfect", keys: ["past perfect", "vorvergangenheit", "had"], q: "Wann brauche ich das past perfect?", a: "Wenn eine Handlung <b>vor</b> einer anderen Vergangenheitshandlung passiert ist: The film <b>had started</b> when we arrived. Oft mit after, before, by the time, when.", topic: "tenses" },
    { id: "passive", keys: ["passive", "passiv", "by agent", "werden"], q: "Wie bilde ich das Passiv?", a: "Form von <b>be</b> + past participle. Die Zeit steckt in be: is built, was built, has been built, will be built, is being built. Den Täter nennst du nur mit <b>by</b>, wenn er wichtig ist.", topic: "passive" },
    { id: "reported", keys: ["reported speech", "indirekte rede", "backshift", "said", "told"], q: "Wie funktioniert die indirekte Rede?", a: "Zeit eine Stufe zurück: present → past, past → past perfect, will → would, can → could. Pronomen und Zeit-/Ortsangaben mitverschieben (today → that day). Fragen mit if/whether, normale Wortstellung, kein do. Befehle: tell/ask + to.", topic: "reported" },
    { id: "ifclauses", keys: ["if", "conditional", "bedingung", "would", "wenn"], q: "Welcher if-Typ ist welcher?", a: "Typ 1: if + present, will (realistisch). Typ 2: if + past, would (unrealistisch jetzt). Typ 3: if + past perfect, would have + Partizip (unrealistisch damals). Im if-Teil nie will oder would.", topic: "conditionals" },
    { id: "relative", keys: ["relative", "who", "which", "whose", "where", "relativsatz"], q: "who, which, whose oder where?", a: "Person → who, Ding → which/that, Besitz → whose, Ort → where, Zeit → when. Nach einem Komma (non-defining) ist <b>that</b> nicht erlaubt.", topic: "relative" },
    { id: "gerund", keys: ["gerund", "infinitive", "ing", "to", "look forward"], q: "Gerund oder to-Infinitiv?", a: "enjoy, avoid, mind, suggest, finish, look forward to + <b>-ing</b>. decide, hope, promise, want, plan, agree + <b>to</b>. Nach Präpositionen immer -ing. Bei stop/remember/try ändert sich die Bedeutung.", topic: "gerund" },
    { id: "modals", keys: ["must", "have to", "mustn't", "don't have to", "modal", "dürfen", "müssen"], q: "mustn't oder don't have to?", a: "<b>mustn't</b> = Verbot (nicht dürfen). <b>don't have to</b> = nicht nötig (nicht müssen). Vergangenheit von must: <b>had to</b>. Zukunft von can: <b>will be able to</b>.", topic: "modals" },
    { id: "wordorder", keys: ["word order", "satzbau", "adverb", "question tag", "frage"], q: "Wie ist die englische Wortstellung?", a: "SVOMPT: Subjekt – Verb – Objekt – Art und Weise – Ort – Zeit. Häufigkeitsadverbien (always, often, never) stehen vor dem Vollverb, aber nach be. In Fragen kommt der Operator vor das Subjekt.", topic: "wordorder" },
    { id: "apostrophe", keys: ["apostroph", "apostrophe", "its", "it's", "don't"], q: "Wann schreibe ich ein Apostroph?", a: "Kurzformen: don't, isn't, I'm, we're. Besitz: Ben's bike, my parents' house. <b>its</b> = sein/ihr (Besitz), <b>it's</b> = it is / it has. Prüfe: Kannst du „it is“ einsetzen? Dann it's.", topic: "wordorder" },
    { id: "muchmany", keys: ["much", "many", "some", "any", "how much"], q: "much oder many?", a: "<b>many</b> + zählbare Nomen (many friends, many books). <b>much</b> + nicht zählbare Nomen (much time, much money). Umgangssprachlich positiv oft a lot of. Fragen: How many people …?", topic: "modals" },
    { id: "comparison", keys: ["comparison", "comparative", "better", "more", "steigerung"], q: "Wie steigere ich Adjektive?", a: "Kurze Adjektive: -er/-est (big → bigger → biggest). Lange: more/most (interesting → more interesting → most interesting). Unregelmäßig: good → better → best, bad → worse → worst. Nie „more better“.", topic: "wordorder" },
    { id: "falsefriends", keys: ["false friend", "handy", "gift", "actual", "become", "chef"], q: "Welche False Friends gibt es?", a: "<b>handy</b> = praktisch, nicht Handy (mobile phone). <b>gift</b> = Geschenk, nicht Gift (poison). <b>actual</b> = tatsächlich, nicht aktuell (current). <b>become</b> = werden, nicht bekommen (get/receive). <b>chef</b> = Koch, nicht Chef (boss).", topic: "tenses" },
    { id: "writing", keys: ["writing", "essay", "email", "summary", "mediation", "schreiben"], q: "Wie schreibe ich einen guten Text?", a: "Struktur vor Stil: Einleitung – Hauptteil – Schluss. Beantworte alle Punkte der Aufgabe. Nutze Absätze und linking words. Prüfe am Ende Zeitformen, Großschreibung und ob du alle Inhaltspunkte abgedeckt hast.", topic: "tenses" }
  ];

  window.__EN_COACH_SAMPLES = [
    "I have saw him yesterday.",
    "She don't like coffee.",
    "If I would have time, I would help you.",
    "I look forward to hear from you.",
    "He go to school by bus.",
    "I am living here since three years.",
    "The house was build in 1990.",
    "I didn't went to the party.",
    "She said me that she was tired.",
    "I am very boring in this lesson."
  ];

  return {
    topics: topics,
    vocab: window.__EN_VOCAB || [],
    reading: window.__EN_READING || [],
    listening: window.__EN_LISTENING || [],
    writing: window.__EN_WRITING || [],
    faq: window.__EN_FAQ || []
  };
})();
