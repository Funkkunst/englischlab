/* =========================================================
   EnglischLab – Language Coach
   Lokaler Grammatik-Checker + Mini-Wissensbasis.
   Keine KI-API: alles läuft als Regelwerk im Browser.
   ========================================================= */

window.Coach = (function () {
  "use strict";

  /* ---------- Wortformen ---------- */

  const PAST_TO_PP = {
    saw: "seen", went: "gone", did: "done", ate: "eaten", took: "taken", wrote: "written",
    came: "come", gave: "given", got: "got", made: "made", spoke: "spoken", ran: "run",
    began: "begun", drank: "drunk", swam: "swum", knew: "known", thought: "thought",
    bought: "bought", brought: "brought", caught: "caught", taught: "taught", found: "found",
    left: "left", met: "met", paid: "paid", read: "read", said: "said", sold: "sold",
    sent: "sent", sat: "sat", slept: "slept", spent: "spent", stood: "stood", told: "told",
    understood: "understood", won: "won", wore: "worn", drove: "driven", rode: "ridden",
    sang: "sung", threw: "thrown", broke: "broken", chose: "chosen", fell: "fallen",
    felt: "felt", heard: "heard", held: "held", kept: "kept", lost: "lost", put: "put",
    rang: "rung", showed: "shown", stole: "stolen", woke: "woken", flew: "flown",
    forgot: "forgotten", grew: "grown", hid: "hidden", hit: "hit", hurt: "hurt",
    lent: "lent", meant: "meant", rode: "ridden", rose: "risen", shook: "shaken",
    shot: "shot", shut: "shut", sank: "sunk", spread: "spread", stole: "stolen"
  };

  const PP_TO_PAST = {};
  Object.keys(PAST_TO_PP).forEach(function (k) { PP_TO_PAST[PAST_TO_PP[k]] = k; });
  PP_TO_PAST.gone = "went";
  PP_TO_PAST.been = "was";
  PP_TO_PAST.done = "did";
  PP_TO_PAST.seen = "saw";

  const PAST_TO_BASE = {
    went: "go", saw: "see", did: "do", ate: "eat", took: "take", wrote: "write", came: "come",
    gave: "give", got: "get", made: "make", spoke: "speak", ran: "run", began: "begin",
    drank: "drink", swam: "swim", knew: "know", thought: "think", bought: "buy",
    brought: "bring", caught: "catch", taught: "teach", found: "find", left: "leave",
    met: "meet", paid: "pay", read: "read", said: "say", sold: "sell", sent: "send",
    sat: "sit", slept: "sleep", spent: "spend", stood: "stand", told: "tell",
    understood: "understand", won: "win", wore: "wear", drove: "drive", rode: "ride",
    sang: "sing", threw: "throw", broke: "break", chose: "choose", fell: "fall",
    felt: "feel", heard: "hear", held: "hold", kept: "keep", lost: "lose", put: "put",
    rang: "ring", showed: "show", stole: "steal", woke: "wake", was: "be", were: "be",
    had: "have", flew: "fly", forgot: "forget", grew: "grow", hid: "hide", hit: "hit",
    hurt: "hurt", lent: "lend", meant: "mean", rose: "rise", shook: "shake", shot: "shoot",
    shut: "shut", sank: "sink", spread: "spread"
  };

  const BASE_TO_PP = {
    be: "been", begin: "begun", break: "broken", bring: "brought", build: "built",
    buy: "bought", catch: "caught", choose: "chosen", come: "come", cost: "cost",
    cut: "cut", do: "done", draw: "drawn", drink: "drunk", drive: "driven",
    eat: "eaten", fall: "fallen", feel: "felt", fight: "fought", find: "found",
    fly: "flown", forget: "forgotten", get: "got", give: "given", go: "gone",
    grow: "grown", have: "had", hear: "heard", hold: "held", keep: "kept",
    know: "known", leave: "left", lose: "lost", make: "made", meet: "met",
    pay: "paid", put: "put", read: "read", ride: "ridden", ring: "rung",
    run: "run", say: "said", see: "seen", sell: "sold", send: "sent",
    show: "shown", sing: "sung", sit: "sat", sleep: "slept", speak: "spoken",
    spend: "spent", stand: "stood", steal: "stolen", swim: "swum", take: "taken",
    teach: "taught", tell: "told", think: "thought", throw: "thrown",
    understand: "understood", wake: "woken", wear: "worn", win: "won",
    write: "written", hit: "hit", hurt: "hurt", let: "let", set: "set",
    shut: "shut", spread: "spread"
  };

  const THIRD = {
    go: "goes", do: "does", have: "has", be: "is", like: "likes", want: "wants",
    need: "needs", play: "plays", live: "lives", work: "works", watch: "watches",
    study: "studies", try: "tries", fly: "flies", carry: "carries", teach: "teaches",
    wash: "washes", fix: "fixes", miss: "misses", pass: "passes", say: "says",
    read: "reads", eat: "eats", take: "takes", make: "makes", get: "gets", come: "comes",
    know: "knows", think: "thinks", feel: "feels", look: "looks", help: "helps",
    find: "finds", give: "gives", love: "loves", hate: "hates", speak: "speaks",
    run: "runs", swim: "swims", buy: "buys", bring: "brings", begin: "begins",
    open: "opens", close: "closes", start: "starts", finish: "finishes", enjoy: "enjoys",
    cry: "cries", understand: "understands", remember: "remembers", forget: "forgets",
    seem: "seems", mean: "means", prefer: "prefers", rain: "rains", snow: "snows",
    shine: "shines", cost: "costs", happen: "happens"
  };

  const ING_VERBS = {
    see: "seeing", hear: "hearing", meet: "meeting", go: "going", visit: "visiting",
    get: "getting", open: "opening", close: "closing", read: "reading", help: "helping",
    work: "working", come: "coming", start: "starting", finish: "finishing", eat: "eating",
    buy: "buying", tell: "telling", talk: "talking", watch: "watching", play: "playing",
    study: "studying", learn: "learning", travel: "travelling", write: "writing",
    make: "making", take: "taking", give: "giving", send: "sending", call: "calling",
    drink: "drinking", swim: "swimming", run: "running", sit: "sitting", stop: "stopping"
  };

  const STATE_VERBS = {
    knowing: "know", liking: "like", wanting: "want", needing: "need",
    understanding: "understand", believing: "believe", belonging: "belong",
    containing: "contain", seeming: "seem", hating: "hate", loving: "love",
    remembering: "remember", meaning: "mean", preferring: "prefer"
  };

  const COMPARATIVE = {
    "more easy": "easier", "more big": "bigger", "more fast": "faster",
    "more happy": "happier", "more heavy": "heavier", "more good": "better",
    "more bad": "worse", "more small": "smaller", "more hot": "hotter",
    "more beautiful": "more beautiful", "more important": "more important"
  };

  const SUPERLATIVE = {
    "most easiest": "easiest", "most biggest": "biggest", "most fastest": "fastest",
    "most happiest": "happiest", "most heaviest": "heaviest", "most smallest": "smallest",
    "most hottest": "hottest", "most best": "best", "most worst": "worst"
  };

  /* ---------- Hilfsfunktionen ---------- */

  function preserveCase(match, out) {
    if (match && match.charAt(0) === match.charAt(0).toUpperCase()) {
      return out.charAt(0).toUpperCase() + out.slice(1);
    }
    return out;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function normalize(s) {
    return String(s || "").toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  }

  /* ---------- Regeln ----------

     Jede Regel:
       re: RegExp (global!)
       run: function (match, ...groups) -> replacement string
       title, why: Erklärung
       kind: "fix" (Standard) oder "warn" (nur Hinweis)

     Regeln werden nacheinander angewendet. Bei „fix“ wird der Text
     tatsächlich korrigiert.
  ------------------------------------ */

  const rules = [];
  function rule(re, run, title, why, kind) {
    rules.push({ re: re, run: run, title: title, why: why, kind: kind || "fix" });
  }

  function mapRun(map, lower) {
    return function (m, prefix, word) {
      const key = String(word || "").toLowerCase();
      const out = map[key];
      if (!out) return m;
      return prefix + preserveCase(word, out);
    };
  }

  /* haben + simple past -> Partizip */
  rule(/\b(have|has|had|having)\s+([a-z]+)\b/gi, function (m, aux, word) {
    const pp = PAST_TO_PP[word.toLowerCase()];
    if (!pp) return m;
    return aux + " " + preserveCase(word, pp);
  }, "Partizip statt simple past", "Nach have/has/had steht das past participle: have seen, has gone, had eaten – nicht have saw, has went, had ate.");

  /* Passiv: be + Grundform -> be + Partizip */
  rule(/\b(was|were|is|are|been|being)\s+([a-z]+)\b/gi, function (m, be, word) {
    const pp = BASE_TO_PP[word.toLowerCase()];
    if (!pp) return m;
    return be + " " + preserveCase(word, pp);
  }, "Passiv: past participle", "Nach einer Form von be steht im Passiv das past participle: was built, was written, is made – nicht was build.");

  /* Passiv mit simple past statt Partizip */
  rule(/\b(was|were)\s+([a-z]+)\b/gi, function (m, be, word) {
    const pp = PAST_TO_PP[word.toLowerCase()];
    if (!pp) return m;
    return be + " " + preserveCase(word, pp);
  }, "Passiv: past participle", "Nach was/were steht im Passiv das past participle: was written, were built – nicht was wrote.");

  /* would have + simple past */
  rule(/\b(would|could|should|must)\s+(have|not have|never)\s+([a-z]+)\b/gi, function (m, modal, aux, word) {
    const pp = PAST_TO_PP[word.toLowerCase()];
    if (!pp) return m;
    return modal + " " + aux + " " + preserveCase(word, pp);
  }, "Partizip nach would have", "Nach would/could/should have steht das past participle: would have gone, should have seen.");

  /* didn't + simple past -> Infinitiv */
  rule(/\b(don't|doesn't|didn't|do not|does not|did not)\s+([a-z]+)\b/gi, function (m, neg, word) {
    const base = PAST_TO_BASE[word.toLowerCase()];
    if (!base) return m;
    return neg + " " + preserveCase(word, base);
  }, "Infinitiv nach don't/doesn't/didn't", "Nach do/does/did steht der Infinitiv: I didn't go – nicht I didn't went.");

  /* since + Zeitdauer -> for */
  rule(/\bsince\s+((?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|a few|many|several)\s+(?:years?|months?|weeks?|days?|hours?|minutes?))\b/gi, function (m, dur) {
    return "for " + dur;
  }, "since oder for?", "since + Startpunkt (since 2020, since Monday), for + Zeitdauer (for three years, for two hours).");

  /* for + Jahreszahl/Wochentag -> since */
  rule(/\bfor\s+((?:19|20)\d{2}|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)\b/g, function (m, point) {
    return "since " + point;
  }, "for oder since?", "Bei einem konkreten Startpunkt steht since: since 2020, since Monday. for steht bei Zeitdauern.");

  /* since mit present progressive / simple present */
  rule(/\b(I'm|I am)\s+(living|working|staying)\s+here\s+since\b/gi, function (m, subj, verb) {
    const v = verb.toLowerCase() === "working" ? "worked" : verb.toLowerCase() === "staying" ? "stayed" : "lived";
    return "I have been " + verb.toLowerCase() + " here since";
  }, "Present perfect progressive", "Mit since/for brauchst du present perfect (progressive): I have been living here since 2020.");

  rule(/\b(I)\s+(live|work|study)\s+here\s+since\b/gi, function (m, subj, verb) {
    const pp = { live: "lived", work: "worked", study: "studied" }[verb.toLowerCase()] || verb;
    return "I have " + pp + " here since";
  }, "Present perfect", "Mit since/for steht das present perfect: I have lived here since 2020.");

  rule(/\b(I)\s+know\s+(him|her|them|it)\s+since\b/gi, function (m, subj, obj) {
    return "I have known " + obj + " since";
  }, "Present perfect", "Zustand von damals bis jetzt: I have known him since 2019.");

  rule(/\b(I'm|I am)\s+(living|working|staying)\s+here\s+for\b/gi, function (m, subj, verb) {
    return "I have been " + verb.toLowerCase() + " here for";
  }, "Present perfect progressive", "Mit since/for brauchst du present perfect (progressive): I have been living here for three years.");

  rule(/\b(I)\s+(live|work|study)\s+here\s+for\b/gi, function (m, subj, verb) {
    const pp = { live: "lived", work: "worked", study: "studied" }[verb.toLowerCase()] || verb;
    return "I have " + pp + " here for";
  }, "Present perfect", "Mit since/for steht das present perfect: I have lived here for three years.");

  rule(/\b(I)\s+know\s+(him|her|them|it)\s+for\b/gi, function (m, subj, obj) {
    return "I have known " + obj + " for";
  }, "Present perfect", "Zustand von damals bis jetzt: I have known him for years.");

  /* mehr/most doppelt */
  Object.keys(COMPARATIVE).forEach(function (bad) {
    if (COMPARATIVE[bad] === bad) return;
    rule(new RegExp("\\b" + bad + "\\b", "gi"), function () { return COMPARATIVE[bad]; }, "Doppelte Steigerung", "Nicht „more“ und -er gleichzeitig: better, easier, bigger. Bei langen Adjektiven bleibt more: more interesting.");
  });
  Object.keys(SUPERLATIVE).forEach(function (bad) {
    rule(new RegExp("\\b" + bad + "\\b", "gi"), function () { return SUPERLATIVE[bad]; }, "Doppelte Steigerung", "Nicht „most“ und -est gleichzeitig: the easiest, the biggest, the best.");
  });
  rule(/\bthe most (cheap|clean|safe|simple|slow|strong|young|loud|quiet)\b/gi, function (m, adj) {
    const map = { cheap: "cheapest", clean: "cleanest", safe: "safest", simple: "simplest", slow: "slowest", strong: "strongest", young: "youngest", loud: "loudest", quiet: "quietest" };
    return "the " + map[adj.toLowerCase()];
  }, "Superlativ", "Kurze Adjektive bilden den Superlativ mit -est, nicht mit most.");

  /* unzählbare Nomen */
  const UNCOUNTABLE = {
    informations: "information", advices: "advice", equipments: "equipment",
    furnitures: "furniture", knowledges: "knowledge", softwares: "software",
    moneys: "money", researches: "research", news: "news", luggages: "luggage",
    breads: "bread", traffic: "traffic"
  };
  Object.keys(UNCOUNTABLE).forEach(function (bad) {
    rule(new RegExp("\\b" + bad + "\\b", "gi"), function (m) { return preserveCase(m, UNCOUNTABLE[bad]); }, "Unzählbares Nomen", "information, advice, furniture und equipment haben keinen Plural. „An information“ ist falsch – richtig ist „a piece of information“.");
  });
  rule(/\ban?\s+(information|advice|furniture|equipment|news)\b/gi, function (m, noun) {
    return "a piece of " + noun;
  }, "Unzählbares Nomen", "Bei unzählbaren Nomen sagst du a piece of information/advice oder some information.");

  rule(/\bpeoples\b/gi, function () { return "people"; }, "people ist schon Plural", "people ist der Plural von person – „peoples“ nur, wenn du von verschiedenen Völkern sprichst.");

  /* typische Kollokationen */
  rule(/\bI\s+am\s+agree\b/gi, function () { return "I agree"; }, "agree ist ein Verb", "agree ist kein Adjektiv: I agree (nicht I am agree).");
  rule(/\bdiscuss\s+about\b/gi, function () { return "discuss"; }, "discuss ohne about", "discuss + Objekt: discuss the problem – nicht discuss about the problem.");
  rule(/\bexplain\s+(me|him|her|us|them)\b/gi, function (m, obj) { return "explain to " + obj; }, "explain to somebody", "explain something to somebody – das „to“ ist Pflicht.");
  rule(/\bmarried\s+with\b/gi, function () { return "married to"; }, "married to", "He is married to Anna – nicht married with.");
  rule(/\bdepend\s+(of|from)\b/gi, function () { return "depend on"; }, "depend on", "It depends on the weather – nicht depend of/from.");
  rule(/\bgood\s+in\b/gi, function () { return "good at"; }, "good at", "good at maths, good at sport – nicht good in.");
  rule(/\bbad\s+in\b/gi, function () { return "bad at"; }, "bad at", "bad at singing – nicht bad in.");
  rule(/\binterested\s+about\b/gi, function () { return "interested in"; }, "interested in", "interested in history – nicht interested about.");
  rule(/\bafraid\s+from\b/gi, function () { return "afraid of"; }, "afraid of", "afraid of dogs – nicht afraid from.");
  rule(/\bproud\s+for\b/gi, function () { return "proud of"; }, "proud of", "proud of you – nicht proud for.");
  rule(/\bmake\s+(a|the)\s+photo\b/gi, function (m, art) { return "take " + art + " photo"; }, "take a photo", "Ein Foto macht man mit take: take a photo – nicht make a photo.");
  rule(/\bin\s+the\s+internet\b/gi, function () { return "on the internet"; }, "on the internet", "Man ist on the internet / on a website – nicht in the internet.");
  rule(/\bgo(?:es|ing)?\s+to\s+home\b/gi, function (m) { return m.replace(/to\s+home/i, "home"); }, "go home", "home ist hier Adverb: go home – nicht go to home.");
  rule(/\bthe\s+same\s+(like|than)\b/gi, function () { return "the same as"; }, "the same as", "the same as me – nicht the same like/than.");
  rule(/\bdifferent\s+than\b/gi, function () { return "different from"; }, "different from", "different from mine – im Britischen Standard; amerikanisch ist than möglich, aber from ist sicherer.");
  rule(/\bdespite\s+of\b/gi, function () { return "despite"; }, "despite ohne of", "despite the rain / in spite of the rain – aber nicht despite of.");
  rule(/\blook(?:ing|s|ed)?\s+forward\s+to\s+([a-z]+)\b/gi, function (m, verb) {
    const ing = ING_VERBS[verb.toLowerCase()];
    if (!ing) return m;
    return m.replace(new RegExp("\\b" + verb + "\\b", "i"), preserveCase(verb, ing));
  }, "look forward to + -ing", "Das „to“ in look forward to ist eine Präposition: I look forward to seeing you.");
  rule(/\bwould\s+you\s+mind\s+to\s+([a-z]+)\b/gi, function (m, verb) {
    const ing = ING_VERBS[verb.toLowerCase()];
    if (!ing) return m;
    return m.replace(new RegExp("\\b" + verb + "\\b", "i"), preserveCase(verb, ing));
  }, "Would you mind + -ing?", "Would you mind opening the window? – nach mind steht das Gerund.");
  rule(/\bbored\s+of\b/gi, function () { return "bored with"; }, "bored with/by", "bored with the film / bored by the rain.");
  rule(/\bam\s+boring\b/gi, function () { return "am bored"; }, "bored oder boring?", "bored = gelangweilt (Gefühl), boring = langweilig (Eigenschaft). „I am boring“ heißt „Ich bin langweilig“.");

  /* 3. Person Singular */
  rule(/\b(he|she|it)\s+(go|do|have|like|want|need|play|live|work|watch|study|try|fly|carry|teach|wash|fix|miss|pass|say|read|eat|take|make|get|come|know|think|feel|look|help|find|give|love|hate|speak|run|swim|buy|bring|begin|open|close|start|finish|enjoy|cry|rain|snow|happen)\b/gi, function (m, subj, verb, offset, str) {
    const before = String(str || "").slice(0, offset || 0).trimEnd();
    if (/\b(do|does|did|will|would|can|could|should|must|may|might|shall|let|make|help)\s*$/i.test(before)) return m;
    const third = THIRD[verb.toLowerCase()];
    if (!third) return m;
    return subj + " " + preserveCase(verb, third);
  }, "3. Person Singular", "Bei he/she/it bekommt das Verb ein -s: he goes, she likes, it works.");

  rule(/\b(he|she|it)\s+don't\b/gi, function (m, subj) { return subj + " doesn't"; }, "doesn't bei he/she/it", "He/she/it + doesn't: He doesn't like coffee.");
  rule(/\b(I|you|we|they)\s+doesn't\b/gi, function (m, subj) { return subj + " don't"; }, "don't bei I/you/we/they", "I/you/we/they + don't: They don't know.");

  /* be-Formen */
  rule(/\bI\s+is\b/g, function () { return "I am"; }, "I am", "I bin = I am. „I is“ ist immer falsch.");
  rule(/\b(he|she|it)\s+are\b/gi, function (m, subj) { return subj + " is"; }, "he/she/it is", "He/she/it + is: She is tired.");
  rule(/\b(they|we|you)\s+is\b/gi, function (m, subj) { return subj + " are"; }, "they/we/you are", "They/we/you + are: They are here.");
  rule(/\bpeople\s+is\b/gi, function () { return "people are"; }, "people are", "people ist Plural: People are funny.");
  rule(/\bpeople\s+has\b/gi, function () { return "people have"; }, "people have", "people ist Plural: People have different opinions.");
  rule(/\b(everybody|everyone|somebody|someone|nobody|no one)\s+are\b/gi, function (m, subj) { return subj + " is"; }, "Indefinitpronomen + is", "everybody/everyone/somebody/nobody sind Singular: Everybody is here.");
  rule(/\b(everybody|everyone|somebody|someone|nobody|no one)\s+have\b/gi, function (m, subj) { return subj + " has"; }, "Indefinitpronomen + has", "everybody/everyone/somebody/nobody + has: Everybody has a phone.");

  /* viel/wenig */
  rule(/\b(much|how much)\s+(people|students|friends|books|things|cars|children)\b/gi, function (m, first, noun) {
    return first.replace(/much/i, "many") + " " + noun;
  }, "many + zählbar", "many people, many books – much steht bei nicht zählbaren Nomen (much time, much money).");

  /* a/an */
  rule(/\ba\s+(hour|honest|honour|heir)\b/gi, function (m, noun) { return "an " + noun; }, "an + stummer h-Laut", "an hour, an honest person – der h-Laut wird nicht gesprochen.");
  rule(/\ban\s+(university|European|one|useful|unique|uniform)\b/gi, function (m, noun) { return "a " + noun; }, "a + Konsonantenlaut", "a university, a European country – hier klingt der Anfang wie „ju“.");

  /* Apostrophe */
  const APOS = { dont: "don't", doesnt: "doesn't", didnt: "didn't", isnt: "isn't", arent: "aren't", wasnt: "wasn't", werent: "weren't", cant: "can't", wont: "won't", havent: "haven't", hasnt: "hasn't", hadnt: "hadn't", couldnt: "couldn't", shouldnt: "shouldn't", wouldnt: "wouldn't", mustnt: "mustn't", neednt: "needn't", im: "I'm", ive: "I've", imnot: "I'm not" };
  Object.keys(APOS).forEach(function (bad) {
    rule(new RegExp("\\b" + bad + "\\b", "gi"), function (m) { return preserveCase(m, APOS[bad]); }, "Apostroph fehlt", "Kurzformen brauchen einen Apostroph: don't, isn't, I'm, can't.");
  });

  /* kleines i */
  rule(/\bi\b/g, function () { return "I"; }, "I großschreiben", "Das Personalpronomen I wird immer großgeschrieben – auch mitten im Satz.");

  /* Zeiten mit Zeitangabe */
  rule(/\b(yesterday|last (?:week|month|year|night|summer|winter))\s+(I|we|they|he|she|you)\s+(?:have|has|'ve)\s+([a-z]+)\b/gi, function (m, time, subj, word) {
    const past = PP_TO_PAST[word.toLowerCase()];
    if (!past) return m;
    return time + " " + subj + " " + preserveCase(word, past);
  }, "Zeitangabe + present perfect", "Bei yesterday/last week steht das simple past: I saw him yesterday – nicht I have seen him yesterday.");

  rule(/\b(I)\s+(have|'ve)\s+been\s+to\s+([A-Za-zäöüÄÖÜß\s]+?)\s+(yesterday|last (?:week|month|year|night))\b/g, function (m, subj, aux, place, time) {
    return subj + " went to " + place.trim() + " " + time;
  }, "Reise in der Vergangenheit", "Bei einer abgeschlossenen Reise mit Zeitangabe: I went to London last year.");

  rule(/\b(have|has)\s+([a-z]+)\b([^.!?]{0,90}?)\b(yesterday|last (?:week|month|year|night|summer)|(?:\d+|two|three|four|five)\s+(?:days|weeks|months|years)\s+ago)\b/gi, function (m, aux, word, middle, time) {
    if (word.toLowerCase() === "been") return m;
    const past = PP_TO_PAST[word.toLowerCase()];
    if (!past) return m;
    return preserveCase(word, past) + middle + time;
  }, "Present perfect + Zeitangabe", "Mit yesterday, last week oder … ago steht das simple past: I saw him yesterday – nicht I have seen him yesterday.");

  /* Zustandsverben */
  Object.keys(STATE_VERBS).forEach(function (bad) {
    rule(new RegExp("\\b(am|is|are|was|were)\\s+" + bad + "\\b", "gi"), function (m, be) {
      return be + " " + STATE_VERBS[bad];
    }, "Zustandsverb nicht im progressive", "know, like, want, need, understand und ähnliche Verben stehen normalerweise im simple present: I know – nicht I am knowing.");
  });

  rule(/\b(have|has|having)\s+(a|an|the)\s+(car|dog|cat|brother|sister|problem|idea|job|house)\b/gi, function (m, verb, art, noun) {
    return (verb.toLowerCase() === "having" ? "have" : verb) + " " + art + " " + noun;
  }, "have = besitzen", "Besitz steht im simple present: I have a car – nicht I am having a car. (Having lunch ist dagegen richtig.)");

  /* Modalverben */
  rule(/\b(must|can|should|could|may|might|will|would)\s+to\s+([a-z]+)\b/gi, function (m, modal, verb) {
    return modal + " " + verb;
  }, "Modalverb + Infinitiv ohne to", "Nach must/can/should/may steht der Infinitiv ohne to: I must go – nicht I must to go.");
  rule(/\bwill\s+can\b/gi, function () { return "will be able to"; }, "will can gibt es nicht", "Zwei Modalverben gehen nicht. Zukunft von can: will be able to.");
  rule(/\bmust(?:ed|s)\b/gi, function () { return "had to"; }, "must hat keine Vergangenheit", "Für die Vergangenheit von must nimmst du had to: I had to work late.");
  rule(/\b(can|may)\s+(?:ed|s)\b/gi, function () { return "was able to"; }, "Ersatzformen", "can und may haben keine regulären Vergangenheitsformen: could, was able to, was allowed to.");

  /* if-Sätze */
  const IF_FIX = {
    "would have": "had", "would have been": "had been", "would have gone": "had gone",
    "would know": "knew", "would be": "were", "would go": "went", "would do": "did",
    "would see": "saw", "would have had": "had had"
  };
  Object.keys(IF_FIX).sort(function (a, b) { return b.length - a.length; }).forEach(function (bad) {
    rule(new RegExp("\\bif\\s+(I|you|he|she|it|we|they)\\s+" + bad + "\\b", "gi"), function (m, subj) {
      return (/^If/.test(m) ? "If" : "if") + " " + subj + " " + IF_FIX[bad];
    }, "Kein would im if-Teil", "Im if-Teil steht simple past (Typ 2) oder past perfect (Typ 3), nie would: If I had time … / If I had known …");
  });
  rule(/\bif\s+(it|he|she)\s+will\s+([a-z]+)\b/gi, function (m, subj, verb) {
    const third = THIRD[verb.toLowerCase()];
    return (/^If/.test(m) ? "If" : "if") + " " + subj + " " + (third || verb);
  }, "Kein will im if-Teil", "Im if-Teil steht das simple present: If it rains … – nicht If it will rain.");
  rule(/\bif\s+(I|you|we|they)\s+will\s+([a-z]+)\b/gi, function (m, subj, verb) {
    return (/^If/.test(m) ? "If" : "if") + " " + subj + " " + verb;
  }, "Kein will im if-Teil", "Im if-Teil steht das simple present: If you come … – nicht If you will come.");

  /* doppelte Verneinung */
  rule(/\b(don't|doesn't|didn't|can't|couldn't|won't|wouldn't|isn't|aren't|wasn't|weren't)\s+((?:[a-z]+\s+)?)(nothing|nobody|nowhere|never)\b/gi, function (m, neg, mid, word) {
    const map = { nothing: "anything", nobody: "anybody", nowhere: "anywhere", never: "ever" };
    return neg + " " + mid + map[word.toLowerCase()];
  }, "Doppelte Verneinung", "Im Englischen gibt es nur eine Verneinung: I don't know anything – nicht I don't know nothing.");

  rule(/\bhardly\s+never\b/gi, function () { return "hardly ever"; }, "hardly ever", "hardly ever = fast nie. „hardly never“ ist doppelt verneint.");

  /* Wortstellung */
  rule(/\b(I|we|they|you)\s+(go|work|play|eat|read|watch|travel)\s+(often|usually|always|never|sometimes)\b/gi, function (m, subj, verb, adv) {
    return subj + " " + adv + " " + verb;
  }, "Häufigkeitsadverb vor dem Verb", "always, usually, often, sometimes, never stehen vor dem Vollverb: I often go – nicht I go often.");
  rule(/\b(he|she|it)\s+(goes|works|plays|eats|reads|watches|travels)\s+(often|usually|always|never|sometimes)\b/gi, function (m, subj, verb, adv) {
    return subj + " " + adv + " " + verb;
  }, "Häufigkeitsadverb vor dem Verb", "Häufigkeitsadverbien stehen vor dem Vollverb: She always arrives late.");
  rule(/\bin\s+the\s+moment\b/gi, function () { return "at the moment"; }, "at the moment", "at the moment = im Moment. „in the moment“ bedeutet eher „in diesem Augenblick“ und ist hier selten gemeint.");
  rule(/\bI\s+go\s+to\s+home\b/gi, function () { return "I go home"; }, "go home", "home steht ohne to: I go home.");
  rule(/\bI\s+am\s+going\s+to\s+home\b/gi, function () { return "I am going home"; }, "go home", "home steht ohne to: I am going home.");

  /* Alter */
  rule(/\bI\s+(?:have|am)\s+(\d{1,2})\s+years\b/gi, function (m, n) { return "I am " + n + " years old"; }, "Alter mit be", "Alter: I am fourteen years old – nicht I have fourteen years.");

  /* Geburt */
  rule(/\bI\s+(?:am|have been)\s+born\b/gi, function () { return "I was born"; }, "I was born", "Geburt steht im simple past: I was born in 2010.");

  /* sonstige Kollokationen */
  rule(/\blisten\s+(music|the radio)\b/gi, function (m, obj) { return "listen to " + obj; }, "listen to", "listen to music – das „to“ gehört dazu.");
  rule(/\bwait\s+me\b/gi, function () { return "wait for me"; }, "wait for", "wait for somebody – nicht wait me.");
  rule(/\breply\s+me\b/gi, function () { return "reply to me"; }, "reply to", "reply to an email / reply to me.");
  rule(/\banswer\s+to\s+me\b/gi, function () { return "answer me"; }, "answer somebody", "answer me – ohne to.");
  rule(/\benter\s+into\s+the\s+room\b/gi, function () { return "enter the room"; }, "enter ohne into", "enter a room – ohne into.");
  rule(/\bcontact\s+to\s+(me|him|her|us|them)\b/gi, function (m, obj) { return "contact " + obj; }, "contact ohne to", "contact me – ohne to.");
  rule(/\bconsists\s+of\s+about\b/gi, function () { return "consists of"; }, "consist of", "consist of = bestehen aus. „of about“ ist doppelt.");
  rule(/\bthe\s+most\s+beautiful\s+most\b/gi, function () { return "the most beautiful"; }, "Steigerung", "Nur eine Superlativform: the most beautiful.");

  /* Warnungen ohne Autokorrektur */
  rule(/\b(very)\s+(very)\b/gi, function (m) { return m; }, "Doppeltes very", "„very very“ klingt schwach. Nimm ein stärkeres Adjektiv: extremely, incredibly, really.", "warn");
  rule(/\b(a lot of)\b/gi, function (m) { return m; }, "Stil-Tipp: a lot of", "In formellen Texten besser: many, much, a great deal of, numerous.", "warn");

  /* ---------- Checker ---------- */

  function check(text) {
    const original = String(text || "");
    let corrected = original;
    const findings = [];
    const seen = {};

    rules.forEach(function (r) {
      if (r.kind === "warn") {
        const matches = corrected.match(r.re);
        if (!matches) return;
        matches.forEach(function (m) {
          const key = r.title + "::" + m.toLowerCase();
          if (seen[key]) return;
          seen[key] = true;
          findings.push({ type: "warn", bad: m, good: "", title: r.title, why: r.why });
        });
        return;
      }
      corrected = corrected.replace(r.re, function () {
        const args = Array.prototype.slice.call(arguments);
        let out;
        try { out = r.run.apply(null, args); } catch (e) { out = args[0]; }
        const match = args[0];
        if (typeof out === "string" && out !== match) {
          const key = r.title + "::" + match.toLowerCase() + "::" + out.toLowerCase();
          if (!seen[key]) {
            seen[key] = true;
            findings.push({ type: "fix", bad: match, good: out, title: r.title, why: r.why });
          }
        }
        return out;
      });
    });

    const words = original.trim() ? original.trim().split(/\s+/).length : 0;
    const sentences = original.trim() ? original.split(/[.!?]+/).filter(function (s) { return s.trim(); }).length : 0;
    const longSentences = original.split(/[.!?]+/).filter(function (s) { return s.trim().split(/\s+/).length > 28; }).length;
    const fixes = findings.filter(function (f) { return f.type === "fix"; }).length;
    const warns = findings.length - fixes;
    let score = 100 - fixes * 9;
    if (score < 0) score = 0;

    return {
      original: original,
      corrected: corrected,
      changed: corrected !== original,
      findings: findings,
      fixes: fixes,
      warns: warns,
      score: score,
      stats: {
        words: words,
        sentences: sentences,
        avg: sentences ? Math.round(words / sentences) : 0,
        long: longSentences
      },
      level: score >= 90 ? "Sehr gut" : score >= 70 ? "Gut" : score >= 50 ? "Da geht noch was" : "Nochmal drüberschauen"
    };
  }

  /* ---------- Mini-Wissensbasis ---------- */

  function ask(query) {
    const q = normalize(query);
    if (!q) return null;
    const faq = (window.EN && window.EN.faq) || [];
    let best = null;
    let bestScore = 0;
    faq.forEach(function (item) {
      let score = 0;
      (item.keys || []).forEach(function (k) {
        const key = normalize(k);
        if (!key) return;
        if (q.indexOf(key) !== -1) score += key.length > 5 ? 3 : 2;
        else if (key.indexOf(q) !== -1 && q.length > 3) score += 1;
      });
      if (q.indexOf(normalize(item.q)) !== -1) score += 4;
      if (score > bestScore) { bestScore = score; best = item; }
    });
    return bestScore >= 2 ? best : null;
  }

  function sentenceStarters() {
    return [
      { q: "Wann benutze ich since, wann for?", id: "sincefor" },
      { q: "Present perfect oder simple past?", id: "ppsp" },
      { q: "Wie bilde ich das Passiv?", id: "passive" },
      { q: "Wie funktioniert die indirekte Rede?", id: "reported" },
      { q: "Welcher if-Typ ist welcher?", id: "ifclauses" },
      { q: "who, which, whose oder where?", id: "relative" },
      { q: "Gerund oder to-Infinitiv?", id: "gerund" },
      { q: "mustn't oder don't have to?", id: "modals" }
    ];
  }

  return {
    check: check,
    ask: ask,
    starters: sentenceStarters,
    normalize: normalize
  };
})();
