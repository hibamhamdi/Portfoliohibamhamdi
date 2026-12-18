const TRANSLATIONS = {
  fr: {
    dir: "ltr",
    lang: "fr",
    title: "Portfolio - Hiba Mhamdi",
    name: "Hiba Mhamdi",
    subtitle: "Traduction trilingue : arabe, français et anglais.",
    navAll: "Tout / À propos",
    navServices: "Services",
    navProjects: "Projets réalisés",
    navCerts: "Attestations",
    navCv: "CV & Expériences",
    navContact: "Contact",
    aboutTitle: "À propos",
    heroRole: "Master en traduction rédactionnelle — ESRFT Tanger",
    aboutText: "Hiba Mhamdi, étudiante en Master de traduction rédactionnelle à l'École Supérieure Roi Fahd de Traduction (ESRFT) à Tanger et titulaire d'une Licence en Éducation (ESEF). Spécialisée dans la traduction trilingue (arabe, français, anglais), la révision et l'accompagnement linguistique, avec un intérêt marqué pour la communication institutionnelle et diplomatique.",
    servicesTitle: "Services de traduction",
    srv1: "Traduction rédactionnelle (arabe, français, anglais)",
    srv2: "Révision, relecture et adaptation de textes",
    srv3: "Traduction institutionnelle et diplomatique",
    projectsTitle: "Projets réalisés",
    p1Title: "Rapport de stage",
    p1Desc: "Document de synthèse et retour d'expérience lié au parcours académique et professionnel.",
    p2Title: "Traduction de rapports institutionnels",
    p2Desc: "Adaptation et révision bilingue de notes de synthèse et documents administratifs avec rigueur terminologique.",
    p3Title: "Glossaire diplomatique trilingue",
    p3Desc: "Structuration d'équivalences terminologiques liées à la communication institutionnelle et au protocole.",
    certsTitle: "Attestations & Certifications",
    c1Title: "Attestation 2024 — Institut Français",
    c2Title: "Attestation 2025 — Institut Français",
    c3Title: "Attestation Rotaract",
    c4Title: "La nuit de la poésie",
    cvTitle: "CV & Expériences",
    cvText: "Licence en Éducation (ESEF), Master en traduction rédactionnelle (ESRFT Tanger) et expériences de rédaction, révision et accompagnement linguistique.",
    cvAr: "CV — Version Arabe",
    cvEn: "CV — Version Anglaise",
    cvFr: "CV — Version Française",
    viewPdf: "Voir PDF",
    contactLabel: "Contact :",
    copyBtn: "Copier",
    copiedMsg: "Adresse copiée.",
    assistantBtn: "Assistant",
    assistantTitle: "Assistant Hiba",
    qCv: "CV",
    qProjects: "Projets",
    qFormation: "Formation",
    qCerts: "Attestations",
    qLang: "Langues",
    qContact: "Contact",
    chatGreeting: "Bonjour. Cet assistant présente le profil de traduction trilingue (FR, AR, EN).",
    chatPlaceholder: "Ex. : CV, projets, formation, attestations...",
    sendBtn: "Envoyer",
    replyCv: "Résumé du CV : Master en traduction rédactionnelle (ESRFT Tanger), Licence en Éducation (ESEF), expériences de rédaction, révision et accompagnement linguistique. Versions PDF disponibles en AR, FR et EN.",
    replyProjects: "Projets réalisés : 1) Rapport de stage (PDF de synthèse et retour d'expérience), 2) Traduction de rapports institutionnels (FR ↔ AR), 3) Glossaire diplomatique trilingue (AR / FR / EN).",
    replyFormation: "Formation : Licence en Éducation (ESEF) et actuellement en Master de traduction rédactionnelle à l'École Supérieure Roi Fahd de Traduction (ESRFT) à Tanger.",
    replyCerts: "Attestations & Certifications : Attestation 2024 — Institut Français, Attestation 2025 — Institut Français, Attestation Rotaract et La nuit de la poésie (PDF disponibles dans la section Attestations).",
    replyLang: "Combinaison linguistique : Arabe, Français et Anglais (traduction rédactionnelle, révision et traduction institutionnelle).",
    replyContact: "Contact : hibamhamdi.translator@gmail.com",
    replyDefault: "Vous pouvez demander : CV, Projets, Formation, Attestations, Langues ou Contact."
  },
  ar: {
    dir: "rtl",
    lang: "ar",
    title: "ملف الأعمال - هبة محمدي",
    name: "هبة محمدي",
    subtitle: "ترجمة ثلاثية اللغات: العربية والفرنسية والإنجليزية.",
    navAll: "الكل / نبذة عني",
    navServices: "الخدمات",
    navProjects: "المشاريع المنجزة",
    navCerts: "الشهادات",
    navCv: "السيرة الذاتية والخبرات",
    navContact: "التواصل",
    aboutTitle: "نبذة عني",
    heroRole: "ماستر الترجمة التحريرية — مدرسة الملك فهد العليا للترجمة بطنجة",
    aboutText: "هبة محمدي، طالبة ماستر في الترجمة التحريرية بمدرسة الملك فهد العليا للترجمة (ESRFT) بطنجة وحاصلة على الإجازة في التربية (ESEF). متخصصة في الترجمة ثلاثية اللغات (العربية، الفرنسية، الإنجليزية)، المراجعة والمواكبة اللغوية، مع اهتمام خاص بالتواصل المؤسسي والدبلوماسي.",
    servicesTitle: "خدمات الترجمة",
    srv1: "الترجمة التحريرية (العربية، الفرنسية، الإنجليزية)",
    srv2: "المراجعة والتدقيق اللغوي وتكييف النصوص",
    srv3: "الترجمة المؤسسية والدبلوماسية",
    projectsTitle: "المشاريع المنجزة",
    p1Title: "تقرير التدريب",
    p1Desc: "وثيقة تركيبية وحصيلة تجربة مرتبطة بالمسار الأكاديمي والمهني.",
    p2Title: "ترجمة التقارير المؤسسية",
    p2Desc: "تكييف ومراجعة ثنائية اللغة للمذكرات التركيبية والوثائق الإدارية بدقة اصطلاحية.",
    p3Title: "مسرد دبلوماسي ثلاثي اللغات",
    p3Desc: "هيكلة المقابلات الاصطلاحية المرتبطة بالتواصل المؤسسي والبروتوكول.",
    certsTitle: "الشهادات والإفادات",
    c1Title: "إفادة 2024 — المعهد الفرنسي",
    c2Title: "إفادة 2025 — المعهد الفرنسي",
    c3Title: "إفادة روتاراكت",
    c4Title: "ليلة الشعر",
    cvTitle: "السيرة الذاتية والخبرات",
    cvText: "إجازة في التربية (ESEF)، وماستر في الترجمة التحريرية (ESRFT طنجة) مع خبرات في التحرير والمراجعة والمواكبة اللغوية.",
    cvAr: "السيرة الذاتية — النسخة العربية",
    cvEn: "السيرة الذاتية — النسخة الإنجليزية",
    cvFr: "السيرة الذاتية — النسخة الفرنسية",
    viewPdf: "عرض PDF",
    contactLabel: "التواصل:",
    copyBtn: "نسخ",
    copiedMsg: "تم نسخ البريد الإلكتروني.",
    assistantBtn: "المساعد",
    assistantTitle: "مساعد هبة",
    qCv: "السيرة الذاتية",
    qProjects: "المشاريع",
    qFormation: "التكوين",
    qCerts: "الشهادات",
    qLang: "اللغات",
    qContact: "التواصل",
    chatGreeting: "مرحباً. يقدم هذا المساعد نبذة عن مسار الترجمة التحريرية (عربي، فرنسي، إنجليزي).",
    chatPlaceholder: "مثال: السيرة الذاتية، المشاريع، التكوين، الشهادات...",
    sendBtn: "إرسال",
    replyCv: "ملخص السيرة الذاتية: ماستر الترجمة التحريرية (ESRFT طنجة)، الإجازة في التربية (ESEF)، وخبرات في التحرير والمراجعة والمواكبة اللغوية. نسخ PDF متوفرة بالعربية والفرنسية والإنجليزية.",
    replyProjects: "المشاريع المنجزة: 1) تقرير التدريب (PDF تركيبي وحصيلة تجربة)، 2) ترجمة التقارير المؤسسية (FR ↔ AR)، 3) مسرد دبلوماسي ثلاثي اللغات (AR / FR / EN).",
    replyFormation: "التكوين الدراسي: حاصلة على الإجازة في التربية (ESEF) وأتابع حالياً ماستر الترجمة التحريرية بمدرسة الملك فهد العليا للترجمة (ESRFT) بطنجة.",
    replyCerts: "الشهادات والإفادات: إفادة 2024 — المعهد الفرنسي، إفادة 2025 — المعهد الفرنسي، إفادة روتاراكت، وليلة الشعر (ملفات PDF متوفرة في قسم الشهادات).",
    replyLang: "اللغات: العربية والفرنسية والإنجليزية (ترجمة تحريرية، مراجعة، وترجمة مؤسسية).",
    replyContact: "البريد الإلكتروني: hibamhamdi.translator@gmail.com",
    replyDefault: "يمكنك السؤال عن: السيرة الذاتية، المشاريع، التكوين، الشهادات، اللغات، أو التواصل."
  },
  en: {
    dir: "ltr",
    lang: "en",
    title: "Portfolio - Hiba Mhamdi",
    name: "Hiba Mhamdi",
    subtitle: "Trilingual translation: Arabic, French, and English.",
    navAll: "All / About",
    navServices: "Services",
    navProjects: "Projects",
    navCerts: "Certificates",
    navCv: "CV & Experience",
    navContact: "Contact",
    aboutTitle: "About",
    heroRole: "Master in Editorial Translation — ESRFT Tangier",
    aboutText: "Hiba Mhamdi, Master's student in editorial translation at King Fahd School of Translation (ESRFT) in Tangier and Bachelor's graduate in Education (ESEF). Specialized in trilingual translation (Arabic, French, English), revision, and linguistic support, with strong interest in institutional and diplomatic communication.",
    servicesTitle: "Translation Services",
    srv1: "Editorial translation (Arabic, French, English)",
    srv2: "Revision, proofreading, and text adaptation",
    srv3: "Institutional and diplomatic translation",
    projectsTitle: "Projects",
    p1Title: "Internship Report",
    p1Desc: "Summary document and feedback from academic and professional experience.",
    p2Title: "Institutional Reports Translation",
    p2Desc: "Bilingual adaptation and revision of briefing notes and administrative documents with terminological rigor.",
    p3Title: "Trilingual Diplomatic Glossary",
    p3Desc: "Structuring terminology equivalents related to institutional communication and protocol.",
    certsTitle: "Certificates & Attestations",
    c1Title: "Attestation 2024 — Institut Français",
    c2Title: "Attestation 2025 — Institut Français",
    c3Title: "Rotaract Attestation",
    c4Title: "Poetry Night",
    cvTitle: "CV & Experience",
    cvText: "Bachelor in Education (ESEF), Master's in Editorial Translation (ESRFT Tangier), with experience in writing, revision, and language support.",
    cvAr: "CV — Arabic Version",
    cvEn: "CV — English Version",
    cvFr: "CV — French Version",
    viewPdf: "View PDF",
    contactLabel: "Contact:",
    copyBtn: "Copy",
    copiedMsg: "Email address copied.",
    assistantBtn: "Assistant",
    assistantTitle: "Hiba's Assistant",
    qCv: "CV",
    qProjects: "Projects",
    qFormation: "Education",
    qCerts: "Certificates",
    qLang: "Languages",
    qContact: "Contact",
    chatGreeting: "Hello. This assistant introduces Hiba's trilingual translation profile (FR, AR, EN).",
    chatPlaceholder: "e.g. CV, projects, education, certificates...",
    sendBtn: "Send",
    replyCv: "CV summary: Master in Editorial Translation (ESRFT Tangier), Bachelor in Education (ESEF), experience in writing, revision, and linguistic support. PDFs available in AR, FR, and EN.",
    replyProjects: "Projects: 1) Internship report (PDF summary & feedback), 2) Institutional reports translation (FR ↔ AR), 3) Trilingual diplomatic glossary (AR / FR / EN).",
    replyFormation: "Education: Bachelor in Education (ESEF) and currently pursuing a Master in Editorial Translation at King Fahd School of Translation (ESRFT) in Tangier.",
    replyCerts: "Certificates & Attestations: Institut Français 2024, Institut Français 2025, Rotaract, and Poetry Night (PDFs available in the Certificates section).",
    replyLang: "Languages: Arabic, French, and English (editorial translation, revision, and institutional translation).",
    replyContact: "Contact: hibamhamdi.translator@gmail.com",
    replyDefault: "You can ask about: CV, Projects, Education, Certificates, Languages, or Contact."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  let currentLang = localStorage.getItem("portfolio_lang") || "fr";

  function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "fr";
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.lang = dict.lang;
    document.documentElement.dir = dict.dir;
    document.title = dict.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.placeholder = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    localStorage.setItem("portfolio_lang", currentLang);
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const appShell = document.querySelector(".app-shell");
  const menuBtn = document.getElementById("menu-btn");
  if (menuBtn && appShell) {
    menuBtn.addEventListener("click", () => {
      const collapsed = appShell.classList.toggle("sidebar-collapsed");
      menuBtn.setAttribute("aria-expanded", String(!collapsed));
    });
  }

  const navLinks = document.querySelectorAll(".sidebar-nav a");
  const panels = document.querySelectorAll("main .panel");
  let activeFilter = "all";

  function applySectionFilter(sectionId) {
    activeFilter = sectionId || "all";

    panels.forEach((panel) => {
      const show = activeFilter === "all" || panel.id === activeFilter;
      panel.hidden = !show;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === activeFilter);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.dataset.section || "all";
      if (target === activeFilter && target !== "all") {
        applySectionFilter("all");
        history.replaceState(null, "", "#apropos");
      } else {
        applySectionFilter(target);
        history.replaceState(null, "", link.getAttribute("href") || "#apropos");
      }
    });
  });

  applySectionFilter("all");

  const copyBtn = document.getElementById("copy-btn");
  const emailText = document.getElementById("email-text");
  const copyMsg = document.getElementById("copy-msg");
  if (copyBtn && emailText && copyMsg) {
    copyBtn.addEventListener("click", async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      copyMsg.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.fr).copiedMsg;
    });
  }

  const chatFab = document.getElementById("chat-fab");
  const chatBox = document.getElementById("chat-box");
  const chatClose = document.getElementById("chat-close");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  function appendMessage(text, sender) {
    if (!chatMessages) return;
    const div = document.createElement("div");
    div.className = `msg ${sender}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotReply(query) {
    const q = query.toLowerCase();
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;

    if (q.includes("attest") || q.includes("cert") || q.includes("شهاد") || q.includes("إفاد")) {
      return dict.replyCerts;
    }
    if (q.includes("projet") || q.includes("project") || q.includes("stage") || q.includes("مشروع") || q.includes("مشاريع") || q.includes("تدريب")) {
      return dict.replyProjects;
    }
    if (q.includes("format") || q.includes("educ") || q.includes("master") || q.includes("licence") || q.includes("تكوين") || q.includes("دراس") || q.includes("إجاز")) {
      return dict.replyFormation;
    }
    if (q.includes("cv") || q.includes("سير") || q.includes("resume") || q.includes("exp")) {
      return dict.replyCv;
    }
    if (q.includes("lang") || q.includes("logh") || q.includes("لغ")) {
      return dict.replyLang;
    }
    if (q.includes("contact") || q.includes("mail") || q.includes("تواصل") || q.includes("إيميل")) {
      return dict.replyContact;
    }
    return dict.replyDefault;
  }

  if (chatFab && chatBox) {
    chatFab.addEventListener("click", () => {
      const isHidden = chatBox.hasAttribute("hidden");
      if (isHidden) {
        chatBox.removeAttribute("hidden");
        chatFab.setAttribute("aria-expanded", "true");
      } else {
        chatBox.setAttribute("hidden", "");
        chatFab.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (chatClose && chatBox && chatFab) {
    chatClose.addEventListener("click", () => {
      chatBox.setAttribute("hidden", "");
      chatFab.setAttribute("aria-expanded", "false");
    });
  }

  document.querySelectorAll(".quick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const question = btn.dataset.q || btn.textContent.trim();
      appendMessage(btn.textContent.trim(), "user");
      appendMessage(getBotReply(question), "bot");
    });
  });

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      appendMessage(text, "user");
      appendMessage(getBotReply(text), "bot");
      chatInput.value = "";
    });
  }

  applyLanguage(currentLang);
});







