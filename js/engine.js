// ===== CODESTARTER AI PROMPT-HANDLING ENGINE =====
// Pure client-side NLP-inspired rule & confidence engine:
// 1. Symbol-preserving normalization & tokenization
// 2. Typo & fuzzy spell correction over coding lexicon
// 3. Session dialogue memory (follow-ups, analogies, examples, mini-quiz)
// 4. Beginner code-snippet bug/pattern diagnosis
// 5. Strict domain guardrails (non-coding homonyms & advanced CS/frameworks)
// 6. Multi-feature scoring with coverage & margin confidence gates

(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory(require("./knowledge.js"));
  } else {
    root.CodeStarterEngine = factory(root.CODESTARTER_DATA);
  }
})(typeof self !== "undefined" ? self : this, function (data) {
  const { KB, COMPARISONS, ADVANCED_TOPICS, NON_CODING_CUES, TYPO_MAP, CHIPS, SMALL, OFF } = data;

  const STOPWORDS = new Set([
    "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
    "am", "do", "does", "did", "doing", "have", "has", "had", "having",
    "i", "me", "my", "mine", "we", "our", "you", "your", "he", "she", "it", "they", "them",
    "this", "that", "these", "those", "what", "which", "who", "whom", "whose",
    "where", "when", "why", "how", "can", "could", "would", "should", "will", "shall", "may", "might",
    "in", "on", "at", "by", "to", "from", "of", "with", "about", "as", "into", "like",
    "and", "or", "but", "so", "yet", "nor", "if", "then", "than", "too", "very", "just",
    "please", "pls", "plz", "tell", "explain", "describe", "define", "give", "show",
    "mean", "means", "meaning", "work", "works", "used", "use", "using", "need", "want",
    "know", "understand", "learn", "help", "someone", "something", "anything", "everything",
    "there", "here", "all", "any", "some", "more", "most", "much", "many", "between", "difference", "vs", "versus", "compare",
    "simply", "simple", "easily", "clearly", "basically", "briefly", "quickly", "actually", "really",
    "example", "examples", "hi", "hello", "hey", "thanks", "thank", "thx", "ty", "ok", "okay"
  ]);

  const SMALL_TOKENS = new Set();
  for (const key of Object.keys(SMALL)) {
    for (const phrase of SMALL[key].k) {
      for (const w of phrase.toLowerCase().split(/\s+/)) SMALL_TOKENS.add(w);
    }
  }

  // Valid everyday English words that must NOT be fuzzy-corrected into coding terms (e.g. "book" -> "bool", "look" -> "loop")
  const ENGLISH_SAFE_WORDS = new Set([
    "book", "look", "cook", "took", "good", "food", "wood", "door", "poor", "room", "home",
    "word", "work", "life", "time", "line", "name", "game", "play", "read", "math", "test",
    "best", "rest", "fast", "last", "past", "lost", "cost", "most", "post", "host", "dust",
    "just", "must", "rust", "mode", "node", "rode", "hope", "rope", "tape", "type", "sort",
    "soft", "port", "part", "cart", "park", "dark", "mark", "card", "hard", "farm", "warm",
    "hand", "land", "sand", "band", "mind", "find", "kind", "wind", "wait", "rain", "pain",
    "main", "gain", "hair", "fair", "pair", "chair", "tree", "free", "real", "deal", "meal",
    "feel", "keep", "deep", "sleep", "week", "need", "seed", "feed", "cars", "dogs", "cats",
    "cake", "bake", "make", "take", "wake", "lake", "sake", "fake", "date", "late", "hate",
    "gate", "rate", "mate", "love", "live", "give", "five", "nine", "zero", "four", "blue",
    "true", "glue", "clue", "shoe", "rice", "nice", "dice", "mice", "price", "twice", "spice",
    "slice", "theory", "story", "history", "biology", "physics", "music", "movie", "hotel",
    "money", "paper", "water", "light", "night", "right", "might", "sight", "fight", "tight"
  ]);

  const CODING_FRAME_WORDS = new Set([
    "programming", "coding", "code", "program", "script", "python", "javascript", "java",
    "cpp", "csharp", "syntax", "debug", "debugging", "compiler", "interpreter", "algorithm",
    "pseudocode", "flowchart", "ide", "vscode", "thonny", "replit", "oop", "recursion",
    "variable", "variables", "function", "functions", "loop", "loops", "conditional",
    "conditionals", "boolean", "integer", "float", "string", "array", "dictionary", "datatype"
  ]);

  const EXTRA_NON_CODING_PHRASES = [
    "string theory", "guitar string", "violin string", "shoelace string", "silly string",
    "grocery list", "shopping list", "bucket list", "wish list", "to do list", "playlist",
    "return policy", "tax return", "point of no return", "crash course", "car crash", "plane crash",
    "world class", "first class", "middle class", "biology class", "history class", "gym class",
    "scientific method", "book index", "object of the game", "type of dog", "types of dogs",
    "type of food", "types of food", "fix my car", "fix a tire", "fix my bike", "bug in my bed",
    "bug in my room", "monty python", "python snake", "java coffee", "java island", "cup of java"
  ];

  // Build lookup structures once at startup
  const TOPIC_BY_ID = new Map(KB.map(t => [t.id, t]));
  const LEXICON = new Set();

  function addLexiconTerms(arr) {
    if (!arr) return;
    for (const phrase of arr) {
      for (const w of phrase.toLowerCase().split(/[^a-z0-9+#_]+/)) {
        if (w.length >= 4 && !w.startsWith("sym_") && !ENGLISH_SAFE_WORDS.has(w)) {
          LEXICON.add(w);
        }
      }
    }
  }

  for (const t of KB) {
    addLexiconTerms(t.strong);
    addLexiconTerms(t.medium);
  }
  for (const w of CODING_FRAME_WORDS) {
    if (w.length >= 4) LEXICON.add(w);
  }
  const LEXICON_LIST = Array.from(LEXICON);

  // Damerau-Levenshtein distance with early cutoff
  function editDistance(a, b) {
    const la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 2) return 99;
    const dp = Array.from({ length: la + 1 }, () => new Array(lb + 1).fill(0));
    for (let i = 0; i <= la; i++) dp[i][0] = i;
    for (let j = 0; j <= lb; j++) dp[0][j] = j;
    for (let i = 1; i <= la; i++) {
      for (let j = 1; j <= lb; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let val = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          val = Math.min(val, dp[i - 2][j - 2] + cost);
        }
        dp[i][j] = val;
      }
    }
    return dp[la][lb];
  }

  function collapseRepeats(w) {
    if (!/(.)\1{2,}/.test(w)) return w;
    // Try keeping double letters (e.g. loooop -> loop) before single (helloooo -> hello -> helo)
    const doubled = w.replace(/(.)\1{2,}/g, "$1$1");
    if (LEXICON.has(doubled) || TYPO_MAP[doubled] || ENGLISH_SAFE_WORDS.has(doubled)) return doubled;
    const singled = w.replace(/(.)\1{2,}/g, "$1");
    if (LEXICON.has(singled) || TYPO_MAP[singled] || ENGLISH_SAFE_WORDS.has(singled)) return singled;
    return doubled;
  }

  function spellCorrect(word) {
    if (TYPO_MAP[word]) return { word: TYPO_MAP[word], corrected: true };
    const collapsed = collapseRepeats(word);
    if (collapsed !== word) {
      if (TYPO_MAP[collapsed]) return { word: TYPO_MAP[collapsed], corrected: true };
      if (LEXICON.has(collapsed)) return { word: collapsed, corrected: true };
      word = collapsed;
    }
    if (word.length < 6 || STOPWORDS.has(word) || ENGLISH_SAFE_WORDS.has(word) || LEXICON.has(word) || word.startsWith("sym_")) {
      return { word, corrected: false };
    }
    const maxDist = word.length >= 7 ? 2 : 1;
    let best = null, bestDist = maxDist + 1, tie = false;
    for (const cand of LEXICON_LIST) {
      if (Math.abs(cand.length - word.length) > maxDist) continue;
      const d = editDistance(word, cand);
      if (d < bestDist) {
        bestDist = d;
        best = cand;
        tie = false;
      } else if (d === bestDist) {
        tie = true;
      }
    }
    if (best && bestDist <= maxDist && !tie) {
      return { word: best, corrected: true };
    }
    return { word, corrected: false };
  }

  function preprocess(raw) {
    let s = String(raw || "").toLowerCase();
    // Preserve language names & operators before punctuation cleanup
    s = s
      .replace(/c\+\+/g, " cpp ")
      .replace(/c#/g, " csharp ")
      .replace(/f-string/g, " fstring ")
      .replace(/object-oriented/g, " object oriented ")
      .replace(/key-value/g, " key value ")
      .replace(/===/g, " sym_strict_eq ")
      .replace(/!==/g, " sym_strict_neq ")
      .replace(/==/g, " sym_eq ")
      .replace(/!=/g, " sym_neq ")
      .replace(/<=/g, " sym_lte ")
      .replace(/>=/g, " sym_gte ")
      .replace(/\+=/g, " sym_plus_eq ")
      .replace(/-=/g, " sym_minus_eq ")
      .replace(/\*\*/g, " sym_pow ")
      .replace(/\/\//g, " sym_comment_slash ")
      .replace(/&&/g, " sym_and ")
      .replace(/\|\|/g, " sym_or ")
      .replace(/=/g, " sym_assign ")
      .replace(/%/g, " sym_mod ")
      .replace(/\b(int|str|float|bool|print|input|range|len)\(\)/g, " $1 ");

    const cleaned = s.replace(/[^a-z0-9_ ]+/g, " ").replace(/\s+/g, " ").trim();
    const rawTokens = cleaned ? cleaned.split(" ") : [];

    const corrections = [];
    const tokens = rawTokens.map(tok => {
      const res = spellCorrect(tok);
      if (res.corrected && res.word !== tok) {
        corrections.push({ from: tok, to: res.word });
      }
      return res.word;
    });

    const normalized = " " + tokens.join(" ") + " ";
    const meaningful = tokens.filter(t => !STOPWORDS.has(t) && t.length > 0);
    return { raw: String(raw || "").trim(), normalized, tokens, meaningful, corrections };
  }

  function hasPhrase(normalized, phrase) {
    const p = phrase.toLowerCase().replace(/c\+\+/g, "cpp").replace(/c#/g, "csharp").replace(/[^a-z0-9_ ]+/g, " ").replace(/\s+/g, " ").trim();
    if (!p) return false;
    return normalized.includes(" " + p + " ");
  }

  function looksLikeGibberish(prep) {
    if (prep.tokens.length === 0) return true;
    const nonSym = prep.tokens.filter(t => !t.startsWith("sym_"));
    if (nonSym.length === 0) return false;
    // Check if any token is recognized in coding, stopwords, English safe, or small talk
    let knownCount = 0;
    for (const t of nonSym) {
      if (STOPWORDS.has(t) || ENGLISH_SAFE_WORDS.has(t) || LEXICON.has(t) || CODING_FRAME_WORDS.has(t) || SMALL_TOKENS.has(t)) {
        knownCount++;
      } else if (/^(yes|no|a|b|c)$/.test(t)) {
        knownCount++;
      } else {
        // Check if it appears in KB weak/medium/strong
        for (const topic of KB) {
          if (topic.medium.includes(t) || topic.weak.includes(t)) { knownCount++; break; }
        }
      }
    }
    if (knownCount > 0) return false;
    // All tokens completely unknown: check if they look like keyboard smash (no vowels or crazy consonant runs)
    const joined = nonSym.join("");
    if (/^\d+$/.test(joined)) return false; // pure number might be something else, handled by low-confidence
    if (joined.length >= 5 && (!/[aeiouy]/.test(joined) || /[bcdfghjklmnpqrstvwxz]{5,}/.test(joined))) return true;
    if (nonSym.length === 1 && nonSym[0].length >= 6) return true;
    return false;
  }

  function detectCodeSnippet(raw) {
    const s = raw.trim();
    // 1. Common beginner bug: `if x = 5` or `while x = 5` (single = inside condition)
    if (/\b(if|elif|while)\b[^=\n]*[^=!<>]=[^=]/i.test(s) && !/==|!=|<=|>=/.test(s)) {
      return {
        intent: "CODE_DIAGNOSIS",
        topicId: "operators",
        heading: "Beginner Code Tip: `=` vs `==`",
        confidence: 95,
        answer: "I spotted a very common beginner mistake in your snippet!\n\nInside an `if` or `while` condition, you used a single **`=`** (assignment) instead of **`==`** (comparison).\n~~~python\n# Wrong:\n# if x = 5:\n\n# Right:\nif x == 5:\n    print(\"x is 5!\")\n~~~\nRemember: **`=`** stores a value, while **`==`** checks if two values are equal.",
        related: ["operators", "conditionals", "debugging"]
      };
    }
    // 2. Python-like function definition
    if (/^\s*def\s+[a-z_]\w*\s*\(/i.test(s)) {
      return {
        intent: "CODE_DIAGNOSIS",
        topicId: "functions",
        heading: "Code Snippet: Function Definition",
        confidence: 90,
        answer: "That snippet defines a **function** using `def`!\n- The name after `def` is how you call it later.\n- Any names inside `( ... )` are **parameters**.\n- Don't forget the colon `:` at the end and 4-space indentation for the body.\n~~~python\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))  # 5\n~~~",
        related: ["functions", "indentation", "scope"]
      };
    }
    // 3. Python-like class definition
    if (/^\s*class\s+[a-z_]\w*\s*[:(]/i.test(s)) {
      return {
        intent: "CODE_DIAGNOSIS",
        topicId: "oop",
        heading: "Code Snippet: Class Blueprint (OOP)",
        confidence: 90,
        answer: "That snippet defines a **class** — a blueprint for creating objects in Object-Oriented Programming!\n" + TOPIC_BY_ID.get("oop").a,
        related: ["oop", "functions", "indentation"]
      };
    }
    // 4. Loop snippet (`for ... in ...:` or `while ...:`)
    if (/^\s*(for\s+\w+\s+in\s+|while\s+.+?:)/i.test(s)) {
      return {
        intent: "CODE_DIAGNOSIS",
        topicId: "loops",
        heading: "Code Snippet: Loop Pattern",
        confidence: 90,
        answer: "That snippet is a **loop**, which repeats the indented block underneath it!\n" + TOPIC_BY_ID.get("loops").a,
        related: ["loops", "lists", "indentation"]
      };
    }
    return null;
  }

  function createSession() {
    const state = {
      lastTopicId: null,
      lastIntent: null,
      pendingQuiz: null,
      turnCount: 0
    };

    function formatTopicChip(id) {
      const t = TOPIC_BY_ID.get(id);
      return t ? t.t : null;
    }

    function buildFollowUps(topicId) {
      const t = TOPIC_BY_ID.get(topicId);
      if (!t) return CHIPS.slice(0, 4);
      const list = ["Explain simpler", "Show another example"];
      if (t.quiz) list.push("Quiz me");
      for (const rid of (t.related || []).slice(0, 2)) {
        const rt = TOPIC_BY_ID.get(rid);
        if (rt) list.push(rt.t);
      }
      return list;
    }

    function stripLeadingSmallTalk(raw) {
      return raw.replace(/^(hi|hello|hey|hii|helo|good morning|good afternoon|good evening|salam|assalam|thanks|thank you|thx|please|pls|ok|okay)[,!.\s]+/i, "").trim();
    }

    function checkNonCodingGuardrail(prep) {
      let nonCodingHits = 0;
      for (const cue of NON_CODING_CUES) {
        if (hasPhrase(prep.normalized, cue)) nonCodingHits++;
      }
      for (const phrase of EXTRA_NON_CODING_PHRASES) {
        if (hasPhrase(prep.normalized, phrase)) nonCodingHits += 2;
      }
      if (nonCodingHits === 0) return null;

      // Count strong coding signals that would prove the user is actually talking about programming
      // (e.g., "Dog class in Python OOP" has "dog", but also "class", "python", "oop")
      let strongCodingSignals = 0;
      for (const t of prep.tokens) {
        if (["programming", "coding", "code", "script", "syntax", "variable", "variables", "function", "functions", "loop", "loops", "oop", "debug", "debugging", "compiler", "interpreter", "algorithm", "pseudocode", "flowchart", "ide", "vscode", "boolean", "integer", "float", "dictionary", "recursion", "sym_eq", "sym_assign", "sym_mod"].includes(t)) {
          strongCodingSignals++;
        }
      }
      for (const topic of KB) {
        for (const p of topic.strong) {
          if (hasPhrase(prep.normalized, p)) strongCodingSignals += 2;
        }
      }

      // If non-coding cues exist and there aren't strong coding signals overriding them, block politely!
      if (strongCodingSignals < 2) {
        return {
          intent: "OFF_TOPIC",
          heading: "Outside Coding Scope",
          confidence: 95,
          answer: "I'm **CodeStarter**, and I'm built exclusively for **beginner programming concepts** — so I don't answer general non-coding questions.\n\nIf you'd like to learn coding fundamentals, try asking about **variables, `if/else`, loops, functions, lists, or debugging**!",
          chips: CHIPS.slice(0, 5),
          corrections: prep.corrections
        };
      }
      return null;
    }

    function checkAdvancedGuardrail(prep) {
      // Allow "should I learn python or ..." if asking about first language
      const askingFirstLang = hasPhrase(prep.normalized, "first language") || hasPhrase(prep.normalized, "which language") || hasPhrase(prep.normalized, "start with");
      for (const group of ADVANCED_TOPICS) {
        for (const term of group.terms) {
          if (hasPhrase(prep.normalized, term)) {
            if (askingFirstLang && (hasPhrase(prep.normalized, "python") || hasPhrase(prep.normalized, "javascript"))) {
              continue;
            }
            const pivotNames = group.pivot.map(formatTopicChip).filter(Boolean);
            return {
              intent: "OUT_OF_SCOPE_ADVANCED",
              heading: "Advanced / Specialized Topic",
              confidence: 92,
              answer: `It looks like you're asking about **${group.label}** (\`${term}\`), which goes beyond my **beginner programming concepts** scope.\n\nInstead of guessing or giving an incomplete answer, I stay strictly focused on core coding fundamentals. Once you master the basics below, jumping into \`${term}\` will be much easier!\n\n**Recommended foundations to explore:** ${pivotNames.map(n => `**${n}**`).join(", ")}.`,
              chips: pivotNames.length ? pivotNames : CHIPS.slice(0, 4),
              corrections: prep.corrections
            };
          }
        }
      }
      return null;
    }

    function checkComparison(prep) {
      const isCompareQuery =
        hasPhrase(prep.normalized, "vs") ||
        hasPhrase(prep.normalized, "versus") ||
        hasPhrase(prep.normalized, "difference") ||
        hasPhrase(prep.normalized, "different") ||
        hasPhrase(prep.normalized, "compare") ||
        /\bbetween\b.+\band\b/.test(prep.normalized);

      if (!isCompareQuery) return null;

      for (const comp of COMPARISONS) {
        const matchA = comp.terms[0].some(term => hasPhrase(prep.normalized, term));
        const matchB = comp.terms[1].some(term => hasPhrase(prep.normalized, term));
        if (matchA && matchB) {
          state.lastTopicId = comp.related[0] || null;
          state.lastIntent = "COMPARISON";
          return {
            intent: "COMPARISON",
            topicId: state.lastTopicId,
            heading: comp.t,
            confidence: 97,
            answer: comp.a,
            chips: comp.related.map(formatTopicChip).filter(Boolean),
            corrections: prep.corrections
          };
        }
      }
      return null;
    }

    function scoreKB(prep) {
      const hasCodingFrame =
        prep.tokens.some(t => CODING_FRAME_WORDS.has(t)) ||
        hasPhrase(prep.normalized, "what is a") ||
        hasPhrase(prep.normalized, "what is an") ||
        hasPhrase(prep.normalized, "what are") ||
        hasPhrase(prep.normalized, "how do") ||
        hasPhrase(prep.normalized, "how does") ||
        hasPhrase(prep.normalized, "explain");

      // Count how many meaningful tokens belong to ANY known coding keyword/title
      const allCodingWords = new Set(CODING_FRAME_WORDS);
      for (const topic of KB) {
        for (const arr of [topic.strong, topic.medium, topic.weak]) {
          for (const p of arr) {
            for (const w of p.toLowerCase().split(/\s+/)) allCodingWords.add(w);
          }
        }
      }

      let knownMeaningful = 0;
      for (const m of prep.meaningful) {
        if (allCodingWords.has(m)) knownMeaningful++;
      }
      const coverage = prep.meaningful.length > 0 ? knownMeaningful / prep.meaningful.length : 0;

      const results = [];
      for (const topic of KB) {
        let score = 0;
        let strongHits = 0;
        let mediumHits = 0;
        let weakHits = 0;
        const matchedTerms = new Set();

        for (const p of topic.strong) {
          if (hasPhrase(prep.normalized, p)) {
            const words = p.split(" ").length;
            score += 7 + (words - 1) * 2;
            strongHits++;
            matchedTerms.add(p);
          }
        }

        for (const m of topic.medium) {
          if (hasPhrase(prep.normalized, m)) {
            const words = m.split(" ").length;
            score += 4.5 + (words - 1) * 1.5;
            mediumHits++;
            matchedTerms.add(m);
          }
        }

        for (const w of topic.weak) {
          if (hasPhrase(prep.normalized, w)) {
            weakHits++;
            matchedTerms.add(w);
          }
        }

        // Weak keywords ONLY contribute if corroborated by a strong/medium hit OR strong coding frame + high coverage
        if (weakHits > 0) {
          if (strongHits > 0 || mediumHits > 0) {
            score += weakHits * 1.8;
          } else if (hasCodingFrame && coverage >= 0.7) {
            score += weakHits * 1.5;
          }
        }

        // Exact title match boost
        if (hasPhrase(prep.normalized, topic.t)) {
          score += 6;
        }

        // Penalize slightly if typos were heavily relied on, and penalize when unknown non-coding nouns dominate
        if (prep.meaningful.length >= 2 && coverage < 0.45 && strongHits === 0) {
          score *= 0.45;
        } else if (prep.meaningful.length >= 3 && coverage < 0.5 && strongHits === 0) {
          score *= 0.65;
        }

        if (score > 0) {
          results.push({ topic, score, strongHits, mediumHits, weakHits, matchedTerms: Array.from(matchedTerms) });
        }
      }

      results.sort((a, b) => b.score - a.score);
      return { results, coverage, hasCodingFrame };
    }

    function respond(rawInput) {
      state.turnCount++;
      const raw = String(rawInput || "").trim();

      if (!raw || !/[a-z0-9=+\-*/%<>!#]/i.test(raw)) {
        return {
          intent: "EMPTY",
          heading: "Ask a Question",
          confidence: 100,
          answer: "Please type a beginner programming question — for example, *\"What is a variable?\"* or *\"For loop vs while loop\"* — or pick one of the suggestions below.",
          chips: CHIPS.slice(0, 5),
          corrections: []
        };
      }

      // 1. Pending interactive quiz check
      if (state.pendingQuiz) {
        const quizMatch = raw.match(/^\s*(?:option\s+|answer\s*(?:is)?\s*)?([abc])\s*[).:]?\s*$/i);
        if (quizMatch) {
          const picked = quizMatch[1].toUpperCase();
          const q = state.pendingQuiz;
          state.pendingQuiz = null;
          const correct = picked === q.answer;
          return {
            intent: "QUIZ_RESULT",
            topicId: q.topicId,
            heading: correct ? "Correct Answer!" : `Not Quite (Answer: ${q.answer})`,
            confidence: 100,
            answer: (correct ? `Nice job! **${picked}** is right.\n\n` : `You picked **${picked}**, but the correct answer is **${q.answer}**.\n\n`) + q.explain,
            chips: buildFollowUps(q.topicId),
            corrections: []
          };
        }
        // User asked a new question instead of answering the quiz
        state.pendingQuiz = null;
      }

      const prep = preprocess(raw);

      // 2. Gibberish check
      if (looksLikeGibberish(prep)) {
        return {
          intent: "UNKNOWN",
          heading: "Didn't Catch That",
          confidence: 15,
          answer: "I didn't recognize any coding concepts in that message, and I don't want to guess.\n\nTry asking a beginner programming question like **\"What is a loop?\"** or type **help** to see all 25 topics I cover.",
          chips: CHIPS.slice(0, 5),
          corrections: []
        };
      }

      // 3. Follow-ups on active topic
      if (prep.tokens.length <= 7) {
        if (hasPhrase(prep.normalized, "quiz me") || hasPhrase(prep.normalized, "test me") || raw.toLowerCase() === "quiz") {
          const target = (state.lastTopicId && TOPIC_BY_ID.get(state.lastTopicId)) || KB[Math.floor(Math.random() * KB.length)];
          if (target && target.quiz) {
            state.pendingQuiz = { ...target.quiz, topicId: target.id };
            state.lastTopicId = target.id;
            return {
              intent: "QUIZ",
              topicId: target.id,
              heading: `Quick Quiz: ${target.t}`,
              confidence: 100,
              answer: `**${target.quiz.q}**\n\n` + target.quiz.options.join("\n") + "\n\n*Tap an option below or type A, B, or C!*",
              chips: ["A", "B", "C"],
              corrections: prep.corrections
            };
          }
        }

        if (state.lastTopicId && TOPIC_BY_ID.has(state.lastTopicId)) {
          const lastTopic = TOPIC_BY_ID.get(state.lastTopicId);
          if (hasPhrase(prep.normalized, "simpler") || hasPhrase(prep.normalized, "easier") || hasPhrase(prep.normalized, "eli5") || hasPhrase(prep.normalized, "simple words") || hasPhrase(prep.normalized, "analogy") || hasPhrase(prep.normalized, "dont understand")) {
            return {
              intent: "FOLLOW_UP_SIMPLER",
              topicId: lastTopic.id,
              heading: `${lastTopic.t} — Simple Analogy`,
              confidence: 96,
              answer: lastTopic.simpler,
              chips: ["Show another example", "Quiz me", ...(lastTopic.related || []).slice(0, 2).map(formatTopicChip).filter(Boolean)],
              corrections: prep.corrections
            };
          }
          if (hasPhrase(prep.normalized, "another example") || hasPhrase(prep.normalized, "show example") || hasPhrase(prep.normalized, "code example") || hasPhrase(prep.normalized, "give me an example") || raw.toLowerCase().trim() === "example") {
            return {
              intent: "FOLLOW_UP_EXAMPLE",
              topicId: lastTopic.id,
              heading: `${lastTopic.t} — Extra Example`,
              confidence: 96,
              answer: lastTopic.extra,
              chips: ["Explain simpler", "Quiz me", ...(lastTopic.related || []).slice(0, 2).map(formatTopicChip).filter(Boolean)],
              corrections: prep.corrections
            };
          }
          if (hasPhrase(prep.normalized, "next topic") || hasPhrase(prep.normalized, "tell me more") || raw.toLowerCase().trim() === "next") {
            const nextId = (lastTopic.related && lastTopic.related[0]) || "variables";
            const nextTopic = TOPIC_BY_ID.get(nextId);
            if (nextTopic) {
              state.lastTopicId = nextTopic.id;
              return {
                intent: "CONCEPT",
                topicId: nextTopic.id,
                heading: nextTopic.t,
                confidence: 94,
                answer: nextTopic.a,
                chips: buildFollowUps(nextTopic.id),
                corrections: prep.corrections
              };
            }
          }
        }
      }

      // 4. Small talk (pure small talk, OR strip leading greeting like "Hey, what is a loop?")
      let pureSmallTalk = null;
      for (const key of ["help", "thanks", "bye", "hi"]) {
        for (const k of SMALL[key].k) {
          if (hasPhrase(prep.normalized, k)) {
            pureSmallTalk = key;
            break;
          }
        }
        if (pureSmallTalk) break;
      }
      if (pureSmallTalk) {
        const stripped = stripLeadingSmallTalk(raw);
        const strippedPrep = stripped ? preprocess(stripped) : { meaningful: [] };
        // Only return small-talk directly if there isn't a real coding question after the greeting
        if (pureSmallTalk === "help" || !stripped || stripped.length < 3 || prep.tokens.length <= 2 || strippedPrep.meaningful.length === 0) {
          return {
            intent: "SMALL_TALK_" + pureSmallTalk.toUpperCase(),
            heading: pureSmallTalk === "help" ? "What I Can Help With" : null,
            confidence: 100,
            answer: SMALL[pureSmallTalk].a,
            chips: pureSmallTalk === "bye" ? [] : CHIPS.slice(0, 5),
            corrections: []
          };
        }
      }

      // 5. Strict non-coding homonym / off-topic guardrail
      const nonCodingBlocked = checkNonCodingGuardrail(prep);
      if (nonCodingBlocked) return nonCodingBlocked;

      // 6. Beginner code snippet analyzer (e.g., `if x = 5:`)
      const snippetDiag = detectCodeSnippet(raw);
      if (snippetDiag) {
        state.lastTopicId = snippetDiag.topicId;
        state.lastIntent = snippetDiag.intent;
        return {
          ...snippetDiag,
          chips: buildFollowUps(snippetDiag.topicId),
          corrections: prep.corrections
        };
      }

      // 7. Out-of-scope advanced / framework guardrail
      const advancedBlocked = checkAdvancedGuardrail(prep);
      if (advancedBlocked) return advancedBlocked;

      // 8. Comparison queries ("X vs Y", "difference between X and Y")
      const compHit = checkComparison(prep);
      if (compHit) return compHit;

      // 9. Weighted KB scoring + precision gate
      const { results, coverage } = scoreKB(prep);
      const top = results[0];
      const second = results[1];

      // Dynamic two-topic comparison if user asked "difference between A and B" for two distinct topics
      const isDiff = hasPhrase(prep.normalized, "vs") || hasPhrase(prep.normalized, "difference") || hasPhrase(prep.normalized, "compare");
      if (isDiff && top && second && top.score >= 4 && second.score >= 4 && top.topic.id !== second.topic.id) {
        state.lastTopicId = top.topic.id;
        return {
          intent: "COMPARISON",
          topicId: top.topic.id,
          heading: `${top.topic.t} vs ${second.topic.t}`,
          confidence: 88,
          answer: `Here is how those two beginner concepts differ:\n\n**1. ${top.topic.t}**\n${top.topic.simpler}\n\n**2. ${second.topic.t}**\n${second.topic.simpler}`,
          chips: [top.topic.t, second.topic.t],
          corrections: prep.corrections
        };
      }
      if (isDiff && top && top.score >= 4 && coverage < 0.75) {
        state.lastTopicId = top.topic.id;
        return {
          intent: "PARTIAL_COMPARISON",
          topicId: top.topic.id,
          heading: `Partial Match: ${top.topic.t}`,
          confidence: 70,
          answer: `I can explain **${top.topic.t}**, though the other term in your comparison isn't in my beginner knowledge base yet — so I won't guess on the missing half.\n\n**About ${top.topic.t}:**\n${top.topic.simpler}`,
          chips: [top.topic.t, ...buildFollowUps(top.topic.id).slice(0, 3)],
          corrections: prep.corrections
        };
      }

      // Strong, confident match (never guess a single weak/medium word when most of the prompt is unknown)
      if (top && top.score >= 4.5 && (top.strongHits > 0 || (top.mediumHits > 0 && coverage >= 0.5) || coverage >= 0.6)) {
        // Check for close ambiguity between two legitimate medium matches
        if (second && top.score < 8 && (top.score - second.score) <= 1.2 && top.strongHits === 0) {
          return {
            intent: "DISAMBIGUATE",
            heading: "Did You Mean One of These?",
            confidence: 58,
            answer: `Your question relates closely to a couple of beginner topics. Which one would you like me to explain?\n\n• **${top.topic.t}**\n• **${second.topic.t}**` + (results[2] && results[2].score >= 3.5 ? `\n• **${results[2].topic.t}**` : ""),
            chips: results.slice(0, 3).map(r => r.topic.t),
            corrections: prep.corrections
          };
        }

        const conf = Math.min(99, Math.round(62 + top.score * 3.5));
        state.lastTopicId = top.topic.id;
        state.lastIntent = "CONCEPT";
        return {
          intent: "CONCEPT",
          topicId: top.topic.id,
          category: top.topic.cat,
          heading: top.topic.t,
          confidence: conf,
          answer: top.topic.a,
          chips: buildFollowUps(top.topic.id),
          corrections: prep.corrections
        };
      }

      // Borderline partial match -> clarify honestly instead of guessing wrong!
      if (top && top.score >= 2.5 && (top.strongHits > 0 || top.mediumHits > 0)) {
        const candidates = results.filter(r => r.score >= 2.5).slice(0, 3);
        return {
          intent: "CLARIFY",
          heading: "Could You Clarify?",
          confidence: 45,
          answer: `I'm not completely sure what you're asking, and I don't want to give you the wrong answer. Did you mean:\n\n` + candidates.map(c => `• **${c.topic.t}**`).join("\n"),
          chips: candidates.map(c => c.topic.t),
          corrections: prep.corrections
        };
      }

      // Honest unknown / off-topic fallback
      return {
        intent: "OFF_TOPIC",
        heading: "Not in My Beginner Scope",
        confidence: 20,
        answer: OFF,
        chips: CHIPS.slice(0, 5),
        corrections: prep.corrections
      };
    }

    function reset() {
      state.lastTopicId = null;
      state.lastIntent = null;
      state.pendingQuiz = null;
      state.turnCount = 0;
    }

    return {
      respond,
      reset,
      getState: () => ({ ...state }),
      getTopics: () => KB,
      getStarterChips: () => CHIPS
    };
  }

  return { createSession, preprocess, KB, COMPARISONS, CHIPS, SMALL, OFF };
});
