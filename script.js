const COMPANY = {
  name: "Technomaze Technologies",
  email: "services@technomazetechnologies.co.zw",
  displayEmail: "services@technomazetechnologies.co.zw",
  phoneDisplay: "+263 713 024 678",
  whatsapp: "https://wa.me/263713024678",
  facebook: "https://www.facebook.com/profile.php?id=100095517394911",
  instagram:
    "https://www.instagram.com/technomazetechnologies?igsh=MWt4MnBycWdrbWU2OQ==",
  brochure: "assets/technomaze-brochure.pdf",
};

const chatbotAnswers = [
  {
    match: ["hello", "hi", "hey"],
    answer:
      "Hello. Welcome to Technomaze Technologies. We provide web development, custom software, mobile apps, IT consulting, cloud solutions, and cybersecurity services.",
  },
  {
    match: ["services", "what do you do", "offer", "provide"],
    answer:
      "Technomaze Technologies offers web development, custom software development, mobile app development, IT consulting, cloud solutions, and cybersecurity solutions.",
  },
  {
    match: ["about", "company", "who are you", "who is technomaze", "overview", "technomaze"],
    answer:
      "Technomaze Technologies is a technology company that helps businesses and organizations build practical digital solutions, including websites, custom software, mobile apps, IT consulting, cloud solutions, and cybersecurity support.",
  },
  {
    match: ["web", "website"],
    answer:
      "We design and develop responsive, modern, SEO-optimized websites for businesses, schools, organizations, and enterprises.",
  },
  {
    match: ["software", "system", "custom software"],
    answer:
      "We build tailored software systems such as school management systems, inventory systems, accounting systems, and business automation platforms.",
  },
  {
    match: ["mobile", "mobile app", "mobile apps", "android", "ios"],
    answer:
      "We develop high-performance Android and iOS mobile applications that help organizations connect with users and improve service delivery.",
  },
  {
    match: ["cloud", "hosting", "deployment"],
    answer:
      "Our cloud solutions include hosting, deployment, and scalability support so systems stay reliable and growth-ready.",
  },
  {
    match: ["cybersecurity", "security", "protect"],
    answer:
      "We provide cybersecurity support through security assessments, infrastructure protection, and safer digital operations planning.",
  },
  {
    match: ["consulting", "strategy", "digital transformation"],
    answer:
      "Our IT consulting helps organizations choose the right digital strategy, infrastructure, and systems for long-term growth.",
  },
  {
    match: ["portfolio", "projects", "work"],
    answer:
      "Our portfolio includes business websites, school management systems, inventory systems, workflow automation solutions, and digital product experiences.",
  },
  {
    match: ["mission"],
    answer:
      "Our mission is to deliver innovative and reliable technology solutions that empower businesses and organizations to thrive in a digital world.",
  },
  {
    match: ["vision"],
    answer:
      "Our vision is to become a leading technology company known for creating impactful and scalable digital innovations.",
  },
  {
    match: ["values", "core values"],
    answer:
      "Our core values are Innovation, Integrity, Reliability, Customer Success, and Continuous Improvement.",
  },
  {
    match: ["founder", "owner"],
    answer:
      "This website currently presents Technomaze Technologies primarily as a company brand focused on services, digital transformation, and client outcomes.",
  },
  {
    match: ["contact", "phone", "number", "whatsapp", "email", "call", "reach"],
    answer: `You can contact Technomaze Technologies on WhatsApp at ${COMPANY.phoneDisplay} or by email at ${COMPANY.displayEmail}.`,
  },
  {
    match: ["price", "pricing", "cost", "quote", "quotation", "how much", "charge"],
    answer:
      "Project pricing depends on the type of solution, features, timeline, and support needs. For an accurate quote, send your project details through the contact form or WhatsApp.",
  },
  {
    match: ["social", "facebook", "instagram"],
    answer:
      "You can find Technomaze Technologies on Facebook and Instagram using the social links in the website footer.",
  },
  {
    match: ["address", "office", "location", "where"],
    answer:
      "Our office address is Zimpost Building First Floor Office 112s. The contact page also includes a location map.",
  },
  {
    match: ["brochure", "download"],
    answer:
      "You can download the Technomaze Technologies brochure using the brochure buttons on the website. It contains the company overview, services, contact details, and visuals.",
  },
];

function buildMailtoLink(subject, body) {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const THEME_STORAGE_KEY = "tm-theme";

function getStoredTheme() {
  let storedTheme;
  try { storedTheme = localStorage.getItem(THEME_STORAGE_KEY); } catch { return null; }
  return storedTheme === "dark" || storedTheme === "light" ? storedTheme : null;
}

function getPreferredTheme() {
  return getStoredTheme() ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

function updateThemeToggles(theme) {
  const isDark = theme === "dark";
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    button.title = isDark ? "Switch to light theme" : "Switch to dark theme";
  });
}

function applyTheme(theme = getPreferredTheme()) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  document.body.dataset.theme = nextTheme;
  try { localStorage.setItem(THEME_STORAGE_KEY, nextTheme); } catch {}
  updateThemeToggles(nextTheme);
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  document.body.classList.add("js-ready");
  createScrollProgress();
  initializeRobotMotion();
  createCookieConsent();

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
    });
  });
});

const siteHeader = document.querySelector(".site-header");

if (siteHeader && !document.querySelector(".site-topbar")) {
  const topbar = document.createElement("div");
  topbar.className = "site-topbar";
  topbar.innerHTML = `
    <div class="container topbar-shell">
      <p>Connecting the world one innovation at a time</p>
      <div class="topbar-links">
        <a href="${COMPANY.whatsapp}" target="_blank" rel="noreferrer">${COMPANY.phoneDisplay}</a>
        <a href="mailto:${COMPANY.displayEmail}">${COMPANY.displayEmail}</a>
      </div>
    </div>
  `;
  siteHeader.parentNode.insertBefore(topbar, siteHeader);
}

const COOKIE_STORAGE_KEY = "tm-cookie-consent";

function createCookieConsent() {
  let consentSaved = false;
  try { consentSaved = Boolean(localStorage.getItem(COOKIE_STORAGE_KEY)); } catch {}
  if (consentSaved || document.querySelector(".cookie-consent")) {
    return;
  }

  const consent = document.createElement("aside");
  consent.className = "cookie-consent";
  consent.setAttribute("aria-label", "Cookie consent");
  consent.innerHTML = `
    <div class="cookie-consent-copy">
      <span class="cookie-kicker">Privacy Notice</span>
      <h2>We use cookies to improve your experience.</h2>
      <p>
        Technomaze Technologies uses essential cookies for site preferences and optional cookies to
        understand how visitors use the website.
      </p>
    </div>
    <div class="cookie-consent-actions">
      <button class="button-secondary cookie-choice" type="button" data-cookie-choice="essential">Essential only</button>
      <button class="button cookie-choice" type="button" data-cookie-choice="accepted">Accept all</button>
    </div>
  `;

  document.body.appendChild(consent);

  requestAnimationFrame(() => {
    consent.classList.add("is-visible");
  });

  consent.querySelectorAll(".cookie-choice").forEach((button) => {
    button.addEventListener("click", () => {
      try { localStorage.setItem(COOKIE_STORAGE_KEY, button.dataset.cookieChoice || "accepted"); } catch {}
      consent.classList.remove("is-visible");
      window.setTimeout(() => consent.remove(), 360);
    });
  });
}

function openBrochureDownload() {
  const brochureLink = document.createElement("a");
  brochureLink.href = COMPANY.brochure;
  brochureLink.download = "";
  brochureLink.click();
}

let scrollProgressBar;

function createScrollProgress() {
  if (document.querySelector(".scroll-progress")) {
    scrollProgressBar = document.querySelector(".scroll-progress span");
    return;
  }

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  progress.innerHTML = "<span></span>";
  document.body.appendChild(progress);
  scrollProgressBar = progress.querySelector("span");
  updateHeaderScrollState();
}

function initializeRobotMotion() {
  const stage = document.querySelector(".robot-stage");
  if (!stage) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pupils = [...stage.querySelectorAll("[data-pupil]")];
  let target = null, frame = 0;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  function render() {
    frame = 0;
    if (reduced.matches) {
      stage.style.setProperty("--scroll", "0");
      pupils.forEach(pupil => { pupil.style.setProperty("--eye-x","0px"); pupil.style.setProperty("--eye-y","0px"); });
      return;
    }
    const hero = stage.closest(".tm-hero");
    const rect = hero.getBoundingClientRect();
    const progress = clamp(-rect.top / Math.max(rect.height,1),0,1);
    stage.style.setProperty("--scroll", progress.toFixed(3));
    pupils.forEach(pupil => {
      const eye = pupil.closest("[data-eye]");
      const eyeBounds = eye.getBoundingClientRect();
      const dx = target ? target.x - (eyeBounds.left + eyeBounds.width/2) : 0;
      const dy = target ? target.y - (eyeBounds.top + eyeBounds.height/2) : 0;
      const magnitude = Math.hypot(dx,dy);
      const distance = Math.min(8, magnitude/15);
      pupil.style.setProperty("--eye-x", (magnitude ? dx/magnitude*distance : 0).toFixed(2)+"px");
      pupil.style.setProperty("--eye-y", (magnitude ? dy/magnitude*distance : 0).toFixed(2)+"px");
    });
  }
  function queue() { if (!frame) frame=requestAnimationFrame(render); }
  window.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    target={x:event.clientX,y:event.clientY};queue();
  },{passive:true});
  document.addEventListener("pointerleave", () => { target=null;queue(); });
  window.addEventListener("blur", () => { target=null;queue(); });
  window.addEventListener("scroll",queue,{passive:true});
  window.addEventListener("resize",queue,{passive:true});
  reduced.addEventListener("change",queue);
  queue();
}

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    });
  });
}

function updateHeaderScrollState() {
  document.body.classList.toggle("header-scrolled", window.scrollY > 18);

  if (scrollProgressBar) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    scrollProgressBar.style.transform = `scaleX(${progress})`;
  }
}

if (siteHeader) {
  updateHeaderScrollState();
  window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
}

function prepareMotionElements() {
  const motionSelectors = [
    ".landing-copy > *",
    ".landing-team",
    ".landing-side > *",
    ".landing-about-panel > *",
    ".page-intro-copy > *",
    ".page-intro-visual",
    ".spotlight",
    ".section-heading",
    ".service-card",
    ".feature-card",
    ".portfolio-card",
    ".blog-card",
    ".info-card",
    ".testimonial-card",
    ".value-card",
    ".strip-card",
    ".timeline",
    ".contact-form",
    ".map-card",
    ".home-impact-intro",
    ".home-impact-item",
    ".home-delivery-copy",
    ".home-delivery-list li",
    ".home-delivery-visual",
    ".page-actions",
    ".footer-newsletter",
    ".footer-wrap",
  ];

  document.querySelectorAll(motionSelectors.join(",")).forEach((element, index) => {
    if (!element.hasAttribute("data-reveal")) {
      element.setAttribute("data-reveal", "lift");
    }

    const delay = Math.min(index % 7, 6) * 55;
    element.style.setProperty("--reveal-delay", `${delay}ms`);
  });
}

prepareMotionElements();

const revealItems = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

requestAnimationFrame(() => {
  document.body.classList.add("motion-ready");
});

function finishReveal(item) {
  const delayValue = item.style.getPropertyValue("--reveal-delay") || "0ms";
  const delay = Number.parseFloat(delayValue) || 0;
  window.setTimeout(() => item.classList.add("reveal-complete"), 980 + delay);
}

if (prefersReducedMotion) {
  revealItems.forEach((item) => {
    item.classList.add("revealed", "reveal-complete");
  });
} else if ("IntersectionObserver" in window && revealItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          finishReveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => {
    item.classList.add("revealed");
    finishReveal(item);
  });
}

const contactForm = document.querySelector("[data-contact-form]");
const statusMessage = document.querySelector(".status-message");

if (contactForm && statusMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const subject = `Website Inquiry - ${formData.get("service") || "General Inquiry"}`;
    const body = [
      "Hello Technomaze Technologies,",
      "",
      "I would like to request a consultation or quotation for the project below.",
      "",
      "Client Details",
      `Name: ${formData.get("name") || ""}`,
      `Email: ${formData.get("email") || ""}`,
      `Phone: ${formData.get("phone") || ""}`,
      "",
      "Service Interest",
      `Service: ${formData.get("service") || ""}`,
      "",
      "Project Message",
      `${formData.get("message") || ""}`,
      "",
      "Preferred next step: Please contact me to discuss scope, timeline, and pricing.",
      "",
      "Sent from the Technomaze Technologies website contact form.",
    ].join("\n");

    window.location.href = buildMailtoLink(subject, body);
    statusMessage.textContent =
      `Your email draft has been prepared for ${COMPANY.displayEmail} with the inquiry details.`;
  });
}

const newsletterForm = document.querySelector("[data-newsletter-form]");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = newsletterForm.querySelector('input[name="newsletter_email"]').value.trim();
    if (!email) {
      return;
    }
    openBrochureDownload();
    const subject = "Brochure Subscription Request";
    const body = `Please add this subscriber and share the Technomaze Technologies PDF brochure.\n\nSubscriber Email: ${email}`;
    window.location.href = buildMailtoLink(subject, body);
  });
}

const chatbotMarkup = `
  <button class="chatbot-toggle" type="button" aria-expanded="false" aria-controls="chatbot-panel" aria-label="Open Technomaze Assistant"><span class="bot-avatar" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><rect x="3" y="7" width="26" height="22" rx="9" fill="#a9d6ff"/><path d="M16 7V3" stroke="#a4f05e" stroke-width="2.5" stroke-linecap="round"/><rect x="6" y="10" width="20" height="15" rx="6" fill="#0a243d"/><circle cx="12" cy="17" r="2.5" fill="#72e2f4"/><circle cx="20" cy="17" r="2.5" fill="#72e2f4"/><path d="M14 22h4" stroke="#72e2f4" stroke-width="1.5" stroke-linecap="round"/></svg></span>Ask us</button>
  <section class="chatbot-panel" id="chatbot-panel" hidden>
    <div class="chatbot-header">
      <strong>Technomaze Assistant</strong>
      <button class="chatbot-close" type="button" aria-label="Close chatbot">×</button>
    </div>
    <div class="chatbot-messages" role="log" aria-live="polite">
      <div class="chatbot-message bot">Hello. Ask me anything about Technomaze Technologies, our services, brochure, or contact details.</div>
    </div>
    <form class="chatbot-form">
      <input type="text" name="chat_input" placeholder="Ask a question..." aria-label="Ask a question" required />
      <button class="button" type="submit">Send</button>
    </form>
  </section>
`;

const chatbot = document.createElement("div");
chatbot.className = "chatbot-widget";
chatbot.innerHTML = chatbotMarkup;
document.body.appendChild(chatbot);

const chatbotToggle = chatbot.querySelector(".chatbot-toggle");
const chatbotPanel = chatbot.querySelector(".chatbot-panel");
const chatbotClose = chatbot.querySelector(".chatbot-close");
const chatbotForm = chatbot.querySelector(".chatbot-form");
const chatbotMessages = chatbot.querySelector(".chatbot-messages");

function setChatbotOpen(open) {
  chatbotToggle.setAttribute("aria-expanded", String(open));
  chatbotPanel.hidden = !open;
  chatbotToggle.setAttribute("aria-label", open ? "Close Technomaze Assistant" : "Open Technomaze Assistant");
  if (open) chatbotForm.elements.chat_input.focus();
}

function addChatMessage(text, role) {
  const bubble = document.createElement("div");
  bubble.className = `chatbot-message ${role}`;
  bubble.textContent = text;
  chatbotMessages.appendChild(bubble);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function answerQuestion(question) {
  const normalized = normalizeQuestion(question);
  const directAnswer = getDirectAnswer(normalized);

  if (directAnswer) {
    return directAnswer;
  }

  const bestHit = chatbotAnswers
    .map((item) => ({
      item,
      score: item.match.reduce((score, keyword) => {
        return score + getKeywordScore(normalized, keyword);
      }, 0),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)[0];

  return (
    bestHit?.item.answer ||
    "I do not have that exact detail in the website content yet. I can accurately help with Technomaze services, contact details, office location, brochure, portfolio, mission, vision, values, and project quotes. For anything more specific, contact Technomaze on WhatsApp at " +
      COMPANY.phoneDisplay +
      " or email " +
      COMPANY.displayEmail +
      "."
  );
}

function normalizeQuestion(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9+@.]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function keywordMatches(text, keyword) {
  const normalizedKeyword = normalizeQuestion(keyword);

  if (!normalizedKeyword) {
    return false;
  }

  if (normalizedKeyword.includes(" ")) {
    return text.includes(normalizedKeyword);
  }

  const pattern = new RegExp(`(^|\\s)${escapeRegExp(normalizedKeyword)}s?(?=\\s|$)`);
  return pattern.test(text);
}

function getKeywordScore(text, keyword) {
  if (!keywordMatches(text, keyword)) {
    return 0;
  }

  const normalizedKeyword = normalizeQuestion(keyword);
  return normalizedKeyword.includes(" ") ? normalizedKeyword.length + 8 : normalizedKeyword.length;
}

function getDirectAnswer(text) {
  if (keywordMatches(text, "whatsapp")) {
    return `Technomaze Technologies WhatsApp number is ${COMPANY.phoneDisplay}. You can also use this link: ${COMPANY.whatsapp}`;
  }

  if (keywordMatches(text, "email")) {
    return `Technomaze Technologies email address is ${COMPANY.displayEmail}.`;
  }

  if (keywordMatches(text, "phone") || keywordMatches(text, "number") || keywordMatches(text, "call")) {
    return `You can contact Technomaze Technologies on ${COMPANY.phoneDisplay}.`;
  }

  if (keywordMatches(text, "address") || keywordMatches(text, "office") || keywordMatches(text, "location")) {
    return "Technomaze Technologies is located at Zimpost Building First Floor Office 112s.";
  }

  return "";
}

chatbotToggle.addEventListener("click", () => {
  setChatbotOpen(chatbotPanel.hidden);
});

chatbotClose.addEventListener("click", () => {
  setChatbotOpen(false);
  chatbotToggle.focus();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !chatbotPanel.hidden) { setChatbotOpen(false);chatbotToggle.focus(); }
  if (e.key === "Escape" && navLinks?.classList.contains("open")) { navLinks.classList.remove("open");navToggle.setAttribute("aria-expanded","false");navToggle.focus(); }
});

chatbotForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = chatbotForm.elements.chat_input;
  const question = input.value.trim();
  if (!question) {
    return;
  }
  addChatMessage(question, "user");
  addChatMessage(answerQuestion(question), "bot");
  input.value = "";
});
