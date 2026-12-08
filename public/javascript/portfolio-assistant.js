(() => {
  const card = document.querySelector(".assistant-card");
  if (!card) return;

  const form = card.querySelector("[data-assistant-form]");
  const input = card.querySelector("#assistantInput");
  const messagesNode = card.querySelector("[data-assistant-messages]");
  const statusNode = card.querySelector("[data-assistant-status]");
  const authButton = card.querySelector("[data-assistant-auth]");
  const sendButton = card.querySelector(".assistant-send");
  const conversation = [];
  let busy = false;
  let signedIn = false;
  let authPending = null;

  const language = () => document.documentElement.lang === "en" ? "en" : "ar";
  const copy = {
    ar: {
      ready: "جاهز للمحادثة", signingIn: "جارٍ فتح تسجيل الدخول إلى Puter...",
      signedIn: "تم تسجيل الدخول · يمكنك بدء المحادثة", thinking: "أفكر في إجابة مناسبة...",
      error: "تعذّر الحصول على رد الآن. تحقّق من الاتصال وحاول مرة أخرى.",
      authError: "لم يكتمل تسجيل الدخول إلى Puter. حاول مرة أخرى من الزر أدناه.",
      loadError: "تعذّر تحميل مكتبة Puter. أعد تحميل الصفحة وحاول مرة أخرى.",
      assistant: "مساعد حربي", you: "أنت"
    },
    en: {
      ready: "Ready to chat", signingIn: "Opening Puter sign-in...",
      signedIn: "Signed in · Ready to chat", thinking: "Preparing a helpful reply...",
      error: "I couldn’t get a reply just now. Check your connection and try again.",
      authError: "Puter sign-in did not finish. Try again using the button below.",
      loadError: "Puter could not load. Refresh the page and try again.",
      assistant: "Harbi assistant", you: "You"
    }
  };
  const t = key => copy[language()][key];
  const puterReady = () => Boolean(window.puter?.ai?.chat && window.puter?.auth?.signIn);

  function renderAuthState() {
    statusNode.textContent = signedIn ? t("signedIn") : (language()==="ar" ? "سجّل الدخول إلى Puter لبدء المحادثة" : "Sign in to Puter to start chatting");
    authButton.hidden = signedIn;
  }

  function addMessage(role, text, options = {}) {
    const message = document.createElement("div");
    message.className = `assistant-message ${role === "user" ? "assistant-message-user" : "assistant-message-ai"}${options.pending ? " assistant-message-pending" : ""}`;
    message.dataset.messageRole = role;
    const label = document.createElement("span");
    label.className = "assistant-message-label";
    label.textContent = role === "user" ? t("you") : "HARBI AI";
    const paragraph = document.createElement("p");
    paragraph.dir = "auto";
    paragraph.textContent = text;
    message.append(label, paragraph);
    messagesNode.append(message);
    messagesNode.scrollTop = messagesNode.scrollHeight;
    return message;
  }

  async function signInFromUserAction() {
    if (authPending) return authPending;
    if (puterReady() && window.puter.auth.isSignedIn()) { signedIn=true; renderAuthState(); return true; }
    if (!puterReady()) {
      statusNode.textContent = t("loadError");
      return false;
    }

    authButton.disabled = true;
    statusNode.textContent = t("signingIn");
    authPending = (async () => {
    try {
      await window.puter.auth.signIn();
      signedIn = Boolean(window.puter.auth.isSignedIn());
      if (!signedIn) throw new Error("Puter sign-in did not establish a session.");
      renderAuthState();
      return true;
    } catch (error) {
      signedIn=false;
      const code=error?.code || error?.errorCode;
      statusNode.textContent = code === "popup_blocked" ? (language()==="ar" ? "اسمح بالنوافذ المنبثقة لهذا الموقع ثم حاول مجددًا." : "Allow pop-ups for this site and retry.") : code === "unsupported_origin" ? (language()==="ar" ? "افتح الموقع عبر HTTP أو HTTPS مباشرة، وليس ملف HTML أو إطار معاينة." : "Open the site directly over HTTP or HTTPS.") : t("authError");
      return false;
    } finally {
      authButton.disabled = false;
    }
    })();
    try { return await authPending; } finally { authPending=null; }
  }

  function systemPrompt() {
    const languageHint = language() === "ar" ? "Reply in Arabic unless the visitor writes in another language." : "Reply in English unless the visitor writes in another language.";
    return `You are the portfolio assistant for Harbi Mohammed Mahdi, an Information Technology student and aspiring web developer. ${languageHint} Help visitors understand the portfolio, projects, skills, and contact options. Be warm, concise, and honest. Do not invent experience, project details, prices, or availability. If a visitor wants to start a project or needs information that is not present, direct them to the contact page, WhatsApp, or email shown on this website.`;
  }

  function extractText(result) {
    const content = result?.message?.content ?? result?.text ?? result;
    if (typeof content === "string") return content.trim();
    if (Array.isArray(content)) return content.map(part => typeof part === "string" ? part : part?.text || "").join("\n").trim();
    return "";
  }

  async function submitMessage(event) {
    event.preventDefault();
    if (busy) return;
    const question = input.value.trim();
    if (!question) return;

    busy = true;
    sendButton.disabled = true;
    input.disabled = true;
    let pendingMessage;
    try {
      signedIn = puterReady() && Boolean(window.puter.auth.isSignedIn());
      if (!signedIn) {
        const authenticated = await signInFromUserAction();
        if (!authenticated) return;
      }
      if (!puterReady()) throw new Error("Puter is unavailable.");

      input.value = "";
      addMessage("user", question);
      const history = conversation.slice(-10);
      const pendingCopy = t("thinking");
      pendingMessage = addMessage("assistant", pendingCopy, { pending: true });
     const response = await window.puter.ai.chat(
  [
    { role: "system", content: systemPrompt() },
    ...history,
    { role: "user", content: question }
  ],
  false,
  {
    model: "gpt-5.4-nano",
    stream: false
  }
);
      const answer = extractText(response);
      if (!answer) throw new Error("Empty assistant response");
      pendingMessage.remove();
      pendingMessage = null;
      conversation.push({ role: "user", content: question }, { role: "assistant", content: answer });
      addMessage("assistant", answer);
    } catch (error) {
      console.error("PUTER AI ERROR:", error);
      console.error("ERROR MESSAGE:", error?.message);
      console.error("ERROR CODE:", error?.code);
      pendingMessage?.remove();
      input.value = question;
      signedIn = puterReady() && Boolean(window.puter.auth.isSignedIn());
      renderAuthState();
      addMessage("assistant", t("error"));
      if (error?.code === "auth_window_closed" || error?.code === "popup_blocked") {
        statusNode.textContent = t("authError");
      }
    } finally {
      busy = false;
      sendButton.disabled = false;
      input.disabled = false;
      input.focus();
    }
  }

  authButton.addEventListener("click", signInFromUserAction);
  form.addEventListener("submit", submitMessage);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  card.querySelectorAll("[data-assistant-prompt]").forEach(button => {
    button.addEventListener("click", () => {
      input.value = button.textContent.trim();
      input.focus();
    });
  });

  try {
    signedIn = puterReady() && Boolean(window.puter.auth.isSignedIn());
  } catch (error) {
    signedIn = false;
  }
  renderAuthState();
  window.addEventListener("portfolio-language-changed", renderAuthState);
})();
