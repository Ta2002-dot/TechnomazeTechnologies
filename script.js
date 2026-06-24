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
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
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
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  updateThemeToggles(nextTheme);
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  createPageLoader();
  createScrollProgress();
  createPointerTracer();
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

function socialIconMarkup(type) {
  const icons = {
    facebook:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.9l.43-3.4H13.5V8.43c0-.99.27-1.67 1.69-1.67H17V3.72c-.32-.04-1.41-.14-2.68-.14-2.66 0-4.48 1.62-4.48 4.6v2.42H7v3.4h2.84V22h3.66Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.52 3.48A11.87 11.87 0 0 0 12.07 0C5.5 0 .16 5.35.16 11.93c0 2.1.55 4.14 1.59 5.95L0 24l6.29-1.65a11.9 11.9 0 0 0 5.78 1.48h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.18-1.24-6.17-3.48-8.42Zm-8.45 18.3h-.01a9.87 9.87 0 0 1-5.02-1.37l-.36-.21-3.73.98.99-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.52 4.36-9.89 9.89-9.89 2.63 0 5.11 1.02 6.97 2.88a9.84 9.84 0 0 1 2.88 6.99c0 5.52-4.36 9.89-9.85 9.89Z"/></svg>',
  };
  return icons[type] || "";
}

const siteFooter = document.querySelector(".footer");

if (siteFooter) {
  siteFooter.innerHTML = `
    <div class="container footer-panel">
      <div class="footer-newsletter">
        <div class="footer-newsletter-copy">
          <p class="eyebrow">Newsletter</p>
          <h2>Stay updated with Technomaze Technologies.</h2>
          <p>
            Subscribe for service updates, project highlights, technology insights, and important
            announcements from our team.
          </p>
        </div>
        <form class="footer-newsletter-form" data-newsletter-form>
          <input type="email" name="newsletter_email" placeholder="Enter your email address" aria-label="Email address" required />
          <button class="button" type="submit">Subscribe</button>
        </form>
      </div>
    </div>
    <div class="container footer-wrap footer-grid">
      <div class="footer-brand">
        <div class="brand footer-branding" style="margin-bottom: 0.8rem;">
          <img src="assets/technomaze-logo-wide.png" alt="Technomaze Technologies logo" />
          <div class="brand-text">
            <strong>Technomaze Technologies</strong>
            <span>Connecting the world one innovation at a time</span>
          </div>
        </div>
        <p class="footer-tagline">
          Innovative digital systems, modern software, and dependable IT services for businesses,
          startups, schools, organizations, and enterprises ready to compete in a connected world.
        </p>
        <div class="social-links">
          <a class="social-icon-link" href="${COMPANY.facebook}" target="_blank" rel="noreferrer" aria-label="Facebook">${socialIconMarkup("facebook")}</a>
          <a class="social-icon-link" href="${COMPANY.instagram}" target="_blank" rel="noreferrer" aria-label="Instagram">${socialIconMarkup("instagram")}</a>
          <a class="social-icon-link" href="${COMPANY.whatsapp}" target="_blank" rel="noreferrer" aria-label="WhatsApp">${socialIconMarkup("whatsapp")}</a>
        </div>
      </div>
      <div class="footer-column">
        <h3>Quick Links</h3>
        <div class="footer-links footer-stack">
          <a href="index.html">Home</a>
          <a href="about.html">About</a>
          <a href="services.html">Services</a>
          <a href="portfolio.html">Portfolio</a>
          <a href="blog.html">Insights</a>
          <a href="contact.html">Contact</a>
        </div>
      </div>
      <div class="footer-column">
        <h3>Services</h3>
        <div class="footer-links footer-stack">
          <a href="services.html">Web Development</a>
          <a href="services.html">Custom Software</a>
          <a href="services.html">Mobile Apps</a>
          <a href="services.html">IT Consulting</a>
          <a href="services.html">Cloud Solutions</a>
          <a href="services.html">Cybersecurity</a>
        </div>
      </div>
      <div class="footer-column">
        <h3>Brochure</h3>
        <p class="footer-tagline">Download the Technomaze Technologies brochure with company overview, services, visuals, and contact details.</p>
        <a class="button" href="${COMPANY.brochure}" download>Download Brochure</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>&copy; ${new Date().getFullYear()} Technomaze Technologies. All Rights Reserved.</p>
      <nav class="footer-legal-links" aria-label="Legal links">
        <a href="terms.html">Terms &amp; Conditions</a>
        <a href="privacy.html">Privacy Policy</a>
      </nav>
    </div>
  `;
}

const COOKIE_STORAGE_KEY = "tm-cookie-consent";

function createCookieConsent() {
  if (localStorage.getItem(COOKIE_STORAGE_KEY) || document.querySelector(".cookie-consent")) {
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
      localStorage.setItem(COOKIE_STORAGE_KEY, button.dataset.cookieChoice || "accepted");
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

function createPageLoader() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const loader = document.createElement("div");
  loader.className = "page-loader";
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-live", "polite");
  loader.innerHTML = `
    <div class="page-loader-card">
      <div class="page-loader-mark">
        <img src="assets/technomaze-mark.png" alt="" aria-hidden="true" />
      </div>
      <div>
        <strong>Technomaze Technologies</strong>
        <span>Loading digital experience</span>
      </div>
    </div>
  `;

  document.body.appendChild(loader);
  document.body.classList.add("page-is-loading");

  requestAnimationFrame(() => {
    loader.classList.add("is-visible");
  });

  const hideLoader = () => {
    loader.classList.remove("is-visible");
    document.body.classList.remove("page-is-loading");
    document.body.classList.add("page-loaded");
    window.setTimeout(() => loader.remove(), 520);
  };

  window.setTimeout(hideLoader, 950);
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

function createPointerTracer() {
  const canUseTracer =
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canUseTracer || document.querySelector(".pointer-tracer")) {
    return;
  }

  const tracer = document.createElement("div");
  tracer.className = "pointer-tracer";
  tracer.setAttribute("aria-hidden", "true");
  tracer.innerHTML = `
    <span class="pointer-core"></span>
    ${Array.from({ length: 7 }, () => '<span class="pointer-trail"></span>').join("")}
  `;
  document.body.appendChild(tracer);

  const core = tracer.querySelector(".pointer-core");
  const trails = Array.from(tracer.querySelectorAll(".pointer-trail"));
  const points = trails.map(() => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 }));
  const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let rafId = 0;

  function renderTracer() {
    points.forEach((point, index) => {
      const previous = index === 0 ? target : points[index - 1];
      const speed = 0.24 - index * 0.018;
      point.x += (previous.x - point.x) * speed;
      point.y += (previous.y - point.y) * speed;
      trails[index].style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
    });

    core.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
    rafId = requestAnimationFrame(renderTracer);
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType && event.pointerType !== "mouse") {
        return;
      }

      target.x = event.clientX;
      target.y = event.clientY;
      tracer.classList.add("is-active");

      if (!rafId) {
        rafId = requestAnimationFrame(renderTracer);
      }
    },
    { passive: true }
  );

  window.addEventListener("pointerdown", () => tracer.classList.add("is-pressing"), { passive: true });
  window.addEventListener("pointerup", () => tracer.classList.remove("is-pressing"), { passive: true });
  document.addEventListener("mouseleave", () => tracer.classList.remove("is-active"));
  document.addEventListener("mouseenter", () => tracer.classList.add("is-active"));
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
    const inquiryService = formData.get("service") || "General Inquiry";
    const senderName = formData.get("name") || "";
    const senderEmail = formData.get("email") || "";
    const senderPhone = formData.get("phone") || "";
    const projectMessage = formData.get("message") || "";
    const subject = `Technomaze Service Inquiry - ${inquiryService}`;
    const body = [
      "Hello Technomaze Technologies Team,",
      "",
      "I would like to request a consultation for the following service:",
      "",
      `Selected Service: ${inquiryService}`,
      "",
      "Client Details",
      `Full Name: ${senderName}`,
      `Email Address: ${senderEmail}`,
      `Phone Number: ${senderPhone || "Not provided"}`,
      "",
      "Project Details:",
      projectMessage,
      "",
      "Preferred Next Step:",
      "Please contact me so we can discuss the best solution, timeline, and quotation.",
      "",
      "Kind regards,",
      senderName,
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
    const body = [
      "Hello Technomaze Technologies Team,",
      "",
      "Please add this email address to the Technomaze Technologies updates list.",
      "",
      `Subscriber Email: ${email}`,
      "",
      "The brochure PDF download was also requested from the website.",
    ].join("\n");
    window.location.href = buildMailtoLink(subject, body);
  });
}

const heroActionContainer = document.querySelector(".hero-actions");
if (heroActionContainer && !heroActionContainer.querySelector("[data-brochure-button]")) {
  const brochureButton = document.createElement("a");
  brochureButton.className = "button-secondary";
  brochureButton.href = COMPANY.brochure;
  brochureButton.setAttribute("download", "");
  brochureButton.setAttribute("data-brochure-button", "true");
  brochureButton.textContent = "Download Brochure";
  heroActionContainer.appendChild(brochureButton);
}

const chatbotMarkup = `
  <button class="chatbot-toggle" type="button" aria-expanded="false" aria-controls="chatbot-panel">Chat</button>
  <section class="chatbot-panel" id="chatbot-panel" hidden>
    <div class="chatbot-header">
      <strong>Technomaze Assistant</strong>
      <button class="chatbot-close" type="button" aria-label="Close chatbot">×</button>
    </div>
    <div class="chatbot-messages">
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
