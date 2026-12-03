// ===== CODESTARTER CHAT UI CONTROLLER =====
(() => {
  const session = window.CodeStarterEngine.createSession();
  const TOPICS = session.getTopics();

  // DOM Elements
  const log = document.getElementById("log");
  const form = document.getElementById("f");
  const input = document.getElementById("q");
  const sendBtn = document.getElementById("send-btn");
  const charCount = document.getElementById("char-count");
  const chipsEl = document.getElementById("chips");
  const clearBtn = document.getElementById("clear");
  const scrollBtn = document.getElementById("scroll-bottom");
  const themeBtn = document.getElementById("theme-btn");
  const menuBtn = document.getElementById("menu-btn");
  const closeSidebarBtn = document.getElementById("close-sidebar");
  const backdrop = document.getElementById("backdrop");
  const topicSearch = document.getElementById("topic-search");
  const topicNav = document.getElementById("topic-nav");

  let isWaiting = false;
  let pendingTimer = null;
  let chatHistory = [];

  // ===== THEME MANAGEMENT =====
  function getPreferredTheme() {
    const saved = localStorage.getItem("codestarter_theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.checked = theme === "light";
    themeBtn.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  }

  applyTheme(getPreferredTheme());
  themeBtn.addEventListener("change", () => {
    const next = themeBtn.checked ? "light" : "dark";
    localStorage.setItem("codestarter_theme", next);
    applyTheme(next);
  });

  // ===== SIDEBAR & MODAL CONTROLS =====
  function isMobile() {
    return window.innerWidth <= 960;
  }

  function closeDrawer() {
    document.body.classList.remove("sidebar-open");
  }

  menuBtn.addEventListener("click", () => {
    if (isMobile()) {
      document.body.classList.toggle("sidebar-open");
    } else {
      document.body.classList.toggle("sidebar-collapsed");
    }
  });

  closeSidebarBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeDrawer();
  });

  // ===== TOPIC EXPLORER SIDEBAR =====
  const CATEGORY_ORDER = [
    "Getting Started",
    "Core Concepts",
    "Control Flow",
    "Data & Structures",
    "Problem Solving"
  ];

  function renderSidebarTopics(filterText = "") {
    const query = filterText.trim().toLowerCase();
    topicNav.textContent = "";
    let totalShown = 0;

    for (const cat of CATEGORY_ORDER) {
      const items = TOPICS.filter(t => t.cat === cat && (
        !query ||
        t.t.toLowerCase().includes(query) ||
        t.cat.toLowerCase().includes(query) ||
        t.strong.some(k => k.includes(query)) ||
        t.medium.some(k => k.includes(query))
      ));
      if (!items.length) continue;

      const group = document.createElement("div");
      group.className = "nav-group";

      const title = document.createElement("div");
      title.className = "nav-group-title";
      title.textContent = cat;
      group.appendChild(title);

      for (const item of items) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nav-item";
        btn.dataset.topicTitle = item.t;

        const ic = document.createElement("i");
        ic.className = item.icon || "fa-solid fa-code";
        ic.setAttribute("aria-hidden", "true");

        const span = document.createElement("span");
        span.textContent = item.t;

        btn.appendChild(ic);
        btn.appendChild(span);
        group.appendChild(btn);
        totalShown++;
      }
      topicNav.appendChild(group);
    }

    if (totalShown === 0) {
      const empty = document.createElement("div");
      empty.className = "nav-empty";
      empty.textContent = "No beginner topics match that filter.";
      topicNav.appendChild(empty);
    }
  }

  topicNav.addEventListener("click", e => {
    const btn = e.target.closest(".nav-item");
    if (!btn) return;
    if (isMobile()) closeDrawer();
    ask(btn.dataset.topicTitle);
  });

  topicSearch.addEventListener("input", () => renderSidebarTopics(topicSearch.value));
  renderSidebarTopics();

  // ===== SAFE SYNTAX HIGHLIGHTER & MARKDOWN RENDERER =====
  const KEYWORDS_RE = /\b(def|return|if|elif|else|for|while|in|break|continue|class|import|from|as|and|or|not|True|False|None|let|const|var|function|true|false|null|public|static|void|int|String|new|print|console|range|len|input)\b/;

  function highlightCodeLine(line, lang) {
    const frag = document.createDocumentFragment();
    // Split comments first (# for Python, // for JS/Java/C++)
    const cmtIdx = lang === "javascript" || lang === "java" ? line.indexOf("//") : line.indexOf("#");
    const codePart = cmtIdx >= 0 ? line.slice(0, cmtIdx) : line;
    const cmtPart = cmtIdx >= 0 ? line.slice(cmtIdx) : "";

    const tokenRe = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\s*\()|\b[A-Za-z_]\w*\b)/g;
    let last = 0;
    let match;
    while ((match = tokenRe.exec(codePart)) !== null) {
      if (match.index > last) {
        frag.appendChild(document.createTextNode(codePart.slice(last, match.index)));
      }
      const tok = match[0];
      const span = document.createElement("span");
      if (tok[0] === '"' || tok[0] === "'") {
        span.className = "tok-str";
      } else if (/^\d/.test(tok)) {
        span.className = "tok-num";
      } else if (KEYWORDS_RE.test(tok)) {
        span.className = "tok-kw";
      } else if (codePart[match.index + tok.length] === "(") {
        span.className = "tok-fn";
      }
      if (span.className) {
        span.textContent = tok;
        frag.appendChild(span);
      } else {
        frag.appendChild(document.createTextNode(tok));
      }
      last = match.index + tok.length;
    }
    if (last < codePart.length) {
      frag.appendChild(document.createTextNode(codePart.slice(last)));
    }
    if (cmtPart) {
      const cSpan = document.createElement("span");
      cSpan.className = "tok-cmt";
      cSpan.textContent = cmtPart;
      frag.appendChild(cSpan);
    }
    return frag;
  }

  function renderCodeBlock(rawSegment) {
    const match = rawSegment.match(/^([a-zA-Z0-9_-]*)\n?([\s\S]*)$/);
    const lang = (match && match[1] ? match[1] : "code").toLowerCase();
    const codeText = (match ? match[2] : rawSegment).replace(/\n$/, "");

    const card = document.createElement("div");
    card.className = "code-card";

    const head = document.createElement("div");
    head.className = "code-head";

    const langLabel = document.createElement("span");
    langLabel.textContent = lang || "code";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copy-btn";
    copyBtn.dataset.code = codeText;
    copyBtn.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i><span>Copy</span>';

    head.appendChild(langLabel);
    head.appendChild(copyBtn);

    const pre = document.createElement("pre");
    const lines = codeText.split("\n");
    lines.forEach((ln, idx) => {
      pre.appendChild(highlightCodeLine(ln, lang));
      if (idx < lines.length - 1) pre.appendChild(document.createTextNode("\n"));
    });

    card.appendChild(head);
    card.appendChild(pre);
    return card;
  }

  function appendInlineCodeOnly(parent, text) {
    const codeRe = /`([^`]+)`/g;
    let last = 0;
    let m;
    while ((m = codeRe.exec(text)) !== null) {
      if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)));
      const code = document.createElement("code");
      code.className = "inline-code";
      code.textContent = m[1];
      parent.appendChild(code);
      last = m.index + m[0].length;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }

  // Safely render inline formatting (**bold**, *italic*, `code`) into a parent DOM element
  function appendInlineFormatted(parent, text) {
    const inlineRe = /(`[^`]+`|\*\*[\s\S]+?\*\*|\*[^*\n]+\*)/g;
    let last = 0;
    let m;
    while ((m = inlineRe.exec(text)) !== null) {
      if (m.index > last) {
        parent.appendChild(document.createTextNode(text.slice(last, m.index)));
      }
      const tok = m[0];
      if (tok.startsWith("`")) {
        const code = document.createElement("code");
        code.className = "inline-code";
        code.textContent = tok.slice(1, -1);
        parent.appendChild(code);
      } else if (tok.startsWith("**")) {
        const strong = document.createElement("strong");
        appendInlineCodeOnly(strong, tok.slice(2, -2));
        parent.appendChild(strong);
      } else if (tok.startsWith("*")) {
        const em = document.createElement("em");
        appendInlineCodeOnly(em, tok.slice(1, -1));
        parent.appendChild(em);
      }
      last = m.index + tok.length;
    }
    if (last < text.length) {
      parent.appendChild(document.createTextNode(text.slice(last)));
    }
  }

  function renderTextSegment(text) {
    const container = document.createElement("div");
    container.className = "msg-text";
    const lines = text.replace(/^\n+|\n+$/g, "").split("\n");

    let listEl = null;
    let listType = null;

    function flushList() {
      if (listEl) {
        container.appendChild(listEl);
        listEl = null;
        listType = null;
      }
    }

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        flushList();
        continue;
      }
      const bulletMatch = line.match(/^(?:[-•])\s+(.+)$/);
      const numMatch = line.match(/^(\d+)\.\s+(.+)$/);

      if (bulletMatch) {
        if (listType !== "ul") {
          flushList();
          listEl = document.createElement("ul");
          listType = "ul";
        }
        const li = document.createElement("li");
        appendInlineFormatted(li, bulletMatch[1]);
        listEl.appendChild(li);
      } else if (numMatch) {
        if (listType !== "ol") {
          flushList();
          listEl = document.createElement("ol");
          listType = "ol";
        }
        const li = document.createElement("li");
        appendInlineFormatted(li, numMatch[2]);
        listEl.appendChild(li);
      } else {
        flushList();
        const p = document.createElement("p");
        appendInlineFormatted(p, rawLine);
        container.appendChild(p);
      }
    }
    flushList();
    return container;
  }

  function renderRichContent(targetEl, rawText) {
    const parts = String(rawText || "").split("~~~");
    parts.forEach((seg, idx) => {
      if (idx % 2 === 1) {
        targetEl.appendChild(renderCodeBlock(seg));
      } else if (seg.trim()) {
        targetEl.appendChild(renderTextSegment(seg));
      }
    });
  }

  // Copy Code button handler via event delegation
  log.addEventListener("click", async e => {
    const btn = e.target.closest(".copy-btn");
    if (!btn) return;
    const code = btn.dataset.code || "";
    try {
      await navigator.clipboard.writeText(code);
      btn.classList.add("copied");
      btn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i><span>Copied!</span>';
      setTimeout(() => {
        btn.classList.remove("copied");
        btn.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i><span>Copy</span>';
      }, 1600);
    } catch {
      btn.querySelector("span").textContent = "Failed";
    }
  });

  // ===== CHAT LOG & SCROLLING =====
  function formatTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function scrollToBottom(smooth = true) {
    requestAnimationFrame(() => {
      log.scrollTo({
        top: log.scrollHeight,
        behavior: smooth ? "smooth" : "auto"
      });
    });
  }

  function updateScrollButton() {
    const distanceFromBottom = log.scrollHeight - log.scrollTop - log.clientHeight;
    scrollBtn.hidden = distanceFromBottom < 120;
  }

  log.addEventListener("scroll", updateScrollButton, { passive: true });
  scrollBtn.addEventListener("click", () => scrollToBottom(true));

  function getIntentBadgeInfo(res) {
    if (!res || !res.intent) return null;
    switch (res.intent) {
      case "CONCEPT":
        return { label: `${res.category || "Concept"} · ${res.confidence}% match`, cls: "ok", icon: "fa-solid fa-check-circle" };
      case "COMPARISON":
        return { label: `Comparison · ${res.confidence}% match`, cls: "ok", icon: "fa-solid fa-scale-balanced" };
      case "CODE_DIAGNOSIS":
        return { label: "Code Diagnosis", cls: "", icon: "fa-solid fa-magnifying-glass-chart" };
      case "FOLLOW_UP_SIMPLER":
        return { label: "Simple Analogy", cls: "", icon: "fa-solid fa-lightbulb" };
      case "FOLLOW_UP_EXAMPLE":
        return { label: "Extra Example", cls: "", icon: "fa-solid fa-code" };
      case "QUIZ":
        return { label: "Interactive Quiz", cls: "", icon: "fa-solid fa-circle-question" };
      case "QUIZ_RESULT":
        return { label: "Quiz Feedback", cls: "ok", icon: "fa-solid fa-award" };
      case "DISAMBIGUATE":
      case "CLARIFY":
      case "PARTIAL_COMPARISON":
        return { label: "Clarification", cls: "warn", icon: "fa-solid fa-circle-exclamation" };
      case "OUT_OF_SCOPE_ADVANCED":
        return { label: "Advanced Topic · Out of Scope", cls: "off", icon: "fa-solid fa-shield-halved" };
      case "OFF_TOPIC":
      case "UNKNOWN":
        return { label: "Outside Coding Scope", cls: "off", icon: "fa-solid fa-ban" };
      default:
        return null;
    }
  }

  function appendMessage(role, text, meta = null) {
    const row = document.createElement("div");
    row.className = "msg-row " + role;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.innerHTML = role === "bot"
      ? '<span class="bot-avatar-icon" aria-hidden="true"></span>'
      : '<i class="fa-solid fa-user"></i>';

    const col = document.createElement("div");
    col.className = "msg-col";

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    if (role === "bot" && meta && meta.heading) {
      const h4 = document.createElement("h4");
      appendInlineFormatted(h4, meta.heading);
      bubble.appendChild(h4);
    }

    if (role === "user") {
      const textDiv = document.createElement("div");
      textDiv.className = "msg-text";
      const p = document.createElement("p");
      p.textContent = text;
      textDiv.appendChild(p);
      bubble.appendChild(textDiv);
    } else {
      renderRichContent(bubble, text);
    }

    const time = document.createElement("div");
    time.className = "msg-time";
    time.textContent = formatTime();

    col.appendChild(bubble);
    col.appendChild(time);
    row.appendChild(avatar);
    row.appendChild(col);
    log.appendChild(row);
    scrollToBottom(true);
    return row;
  }

  const WORKING_WORDS = [
    "Tokenizing…",
    "Disambiguating…",
    "Calibrating…",
    "Synthesizing…",
    "Formulating…",
    "Evaluating…"
  ];

  function showTypingIndicator() {
    const row = document.createElement("div");
    row.className = "msg-row bot";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.innerHTML = '<span class="bot-avatar-icon" aria-hidden="true"></span>';

    const col = document.createElement("div");
    col.className = "msg-col";

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    const wrap = document.createElement("div");
    wrap.className = "typing-row";
    wrap.innerHTML = '<span class="dots"><span></span><span></span><span></span></span>';

    const label = document.createElement("span");
    label.className = "typing-label";
    let idx = Math.floor(Math.random() * WORKING_WORDS.length);
    label.textContent = WORKING_WORDS[idx];
    wrap.appendChild(label);

    const cycleId = setInterval(() => {
      idx = (idx + 1) % WORKING_WORDS.length;
      const nextLabel = document.createElement("span");
      nextLabel.className = "typing-label";
      nextLabel.textContent = WORKING_WORDS[idx];
      wrap.replaceChild(nextLabel, wrap.querySelector(".typing-label"));
    }, 850);

    row._cycleId = cycleId;
    bubble.appendChild(wrap);
    col.appendChild(bubble);
    row.appendChild(avatar);
    row.appendChild(col);
    log.appendChild(row);
    scrollToBottom(true);
    return row;
  }

  // ===== DYNAMIC CONTEXTUAL CHIPS =====
  function renderChips(list) {
    chipsEl.textContent = "";
    const items = (list && list.length ? list : session.getRandomStarterChips(5)).slice(0, 6);
    items.forEach(text => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.setAttribute("role", "listitem");
      btn.textContent = text;
      chipsEl.appendChild(btn);
    });
  }

  chipsEl.addEventListener("click", e => {
    const btn = e.target.closest(".chip");
    if (!btn || isWaiting) return;
    ask(btn.textContent);
  });

  // ===== COMPOSER & SUBMIT FLOW =====
  let flyTimer = null;
  function triggerSendPlaneFlight() {
    sendBtn.classList.remove("is-flying");
    void sendBtn.offsetWidth;
    sendBtn.classList.add("is-flying");
    if (flyTimer) clearTimeout(flyTimer);
    flyTimer = setTimeout(() => {
      sendBtn.classList.remove("is-flying");
      flyTimer = null;
    }, 600);
  }

  sendBtn.addEventListener("pointerdown", () => {
    if (!sendBtn.disabled) triggerSendPlaneFlight();
  });
  function resizeTextarea() {
    input.style.height = "auto";
    const nextH = Math.min(input.scrollHeight, 132);
    input.style.height = nextH + "px";
    input.style.overflowY = input.scrollHeight > 132 ? "auto" : "hidden";
  }

  function updateComposerState() {
    const len = input.value.length;
    sendBtn.disabled = isWaiting || input.value.trim().length === 0;
    charCount.textContent = len > 240 ? `${len}/400` : "";
  }

  input.addEventListener("input", () => {
    resizeTextarea();
    updateComposerState();
  });

  input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!sendBtn.disabled) form.requestSubmit();
    }
  });

  function streamBubbleContent(bubble, onDone) {
    const queue = [];
    const walker = document.createTreeWalker(bubble, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains("code-card")) {
          return NodeFilter.FILTER_ACCEPT;
        }
        if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim().length > 0 && !node.parentElement.closest(".code-card")) {
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_SKIP;
      }
    });

    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeType === Node.ELEMENT_NODE) {
        n.style.opacity = "0";
        n.style.transform = "translateY(4px)";
        n.style.transition = "opacity 0.25s ease, transform 0.25s ease";
        queue.push({ type: "card", el: n });
      } else {
        const words = n.nodeValue.match(/\S+\s*/g) || [n.nodeValue];
        n.nodeValue = "";
        for (const w of words) {
          queue.push({ type: "word", node: n, text: w });
        }
      }
    }

    if (queue.length === 0) {
      if (onDone) onDone();
      return;
    }

    let i = 0;
    const step = queue.length > 90 ? 2 : 1;
    const timer = setInterval(() => {
      for (let k = 0; k < step && i < queue.length; k++, i++) {
        const item = queue[i];
        if (item.type === "card") {
          item.el.style.opacity = "1";
          item.el.style.transform = "translateY(0)";
        } else {
          item.node.nodeValue += item.text;
        }
      }
      scrollToBottom(false);
      if (i >= queue.length) {
        clearInterval(timer);
        if (onDone) onDone();
      }
    }, 26);
  }

  async function fetchGeminiOrFallback(text) {
    if (session.getState().pendingQuiz && /^\s*(?:option\s+|answer\s*(?:is)?\s*)?([abc])\s*[).:]?\s*$/i.test(text)) {
      return session.respond(text);
    }
    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: chatHistory })
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.answer) {
          session.syncContext(text);
          const isQuizChoices = Array.isArray(data.chips) && data.chips.length === 3 && data.chips.every(c => /^[ABC]$/.test(c));
          if (!isQuizChoices) {
            const safeChips = Array.isArray(data.chips) ? data.chips.filter(c => session.isAnswerable(c)) : [];
            data.chips = safeChips.length >= 3
              ? safeChips
              : session.generateContextualChips(text, { answer: data.answer, exclude: [text] });
          }
          return data;
        }
      }
    } catch {
      // Offline / local file:// fallback
    }
    return session.respond(text);
  }

  function ask(rawText) {
    const text = String(rawText || "").trim();
    if (!text || isWaiting) return;

    isWaiting = true;
    appendMessage("user", text);
    input.value = "";
    resizeTextarea();
    updateComposerState();

    const typingRow = showTypingIndicator();
    const minDelay = new Promise(resolve => {
      pendingTimer = setTimeout(resolve, 1800);
    });

    Promise.all([fetchGeminiOrFallback(text), minDelay]).then(([res]) => {
      if (typingRow._cycleId) clearInterval(typingRow._cycleId);
      typingRow.remove();

      chatHistory.push({ role: "user", text });
      chatHistory.push({ role: "model", text: res.answer });
      if (chatHistory.length > 12) chatHistory = chatHistory.slice(-12);

      const msgRow = appendMessage("bot", res.answer, res);
      const bubble = msgRow.querySelector(".bubble");
      streamBubbleContent(bubble, () => {
        renderChips(res.chips);
        isWaiting = false;
        pendingTimer = null;
        updateComposerState();
        if (!isMobile()) input.focus();
      });
    });
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!sendBtn.disabled && !sendBtn.classList.contains("is-flying")) {
      triggerSendPlaneFlight();
    }
    ask(input.value);
  });

  function startNewChat() {
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = null;
    }
    isWaiting = false;
    chatHistory = [];
    session.reset();
    log.textContent = "";
    const welcome = window.CodeStarterEngine.SMALL.hi.a;
    appendMessage("bot", welcome, {
      intent: "SMALL_TALK_HI",
      heading: "Welcome to CodeStarter"
    });
    renderChips(session.getRandomStarterChips(5));
    updateComposerState();
    scrollBtn.hidden = true;
  }

  clearBtn.addEventListener("click", startNewChat);

  // Initialize app
  startNewChat();
})();
