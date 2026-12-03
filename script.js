// =========================================================
// Portfolio script — shared by every page
// The header, side menu and footer are written ONCE here,
// so you only edit them in one place.
// =========================================================

// ---------- 1) Your pages, contact info and social links ----------
const PAGES = [
  { key: "home",         href: "index.html",        label: "Home" },
  { key: "bdoc",         href: "bdoc.html",         label: "BDOC" },
  { key: "icditc",       href: "icditc.html",       label: "ICDITC" },
  { key: "achievements", href: "achievements.html", label: "Achievements" },
  { key: "knowledge",    href: "knowledge.html",    label: "Knowledge Sharing" },
  { key: "contact",      href: "contact.html",      label: "Contact" },
];

const EMAIL = "rashedrahman864@gmail.com";

const ICONS = {
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.4V21h-4v-5.8c0-1.4 0-3.2-1.95-3.2-1.95 0-2.25 1.5-2.25 3.1V21H9z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.7-4.5 4.4V10H7v4h2.5v8h4v-8H17l.6-4h-4.1V8.6c0-.4.2-.6.5-.6z"/></svg>',
  email:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  card:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2.2"/><path d="M13 10h5M13 14h3"/></svg>',
};

const SOCIALS = [
  { name: "Email",        icon: "email",    href: "mailto:" + EMAIL },
  { name: "LinkedIn",     icon: "linkedin", href: "https://www.linkedin.com/in/azizur-rahman-rashed-71a81a405" },
  { name: "Facebook",     icon: "facebook", href: "https://www.facebook.com/rashedrahman864" },
  { name: "Digital card", icon: "card",     href: "https://card.taphex.com/z9q1x4m7n" },
];

const current = document.body.dataset.page || "home";

const socialsHTML = () =>
  `<div class="socials">${SOCIALS.map((s) =>
    `<a href="${s.href}" ${s.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} aria-label="${s.name}" title="${s.name}">${ICONS[s.icon]}</a>`
  ).join("")}</div>`;

// ---------- 2) Header + side menu ----------
const header = document.getElementById("site-header");
if (header) {
  header.className = "nav";
  header.innerHTML = `
    <a href="index.html" class="nav__logo" aria-label="Home">RASHED<span>.</span></a>
    <nav class="nav__links" aria-label="Main">
      ${PAGES.map((p) => `<a href="${p.href}" class="${p.key === current ? "is-active" : ""} ${p.key === "contact" ? "nav__cta" : ""}">${p.label}</a>`).join("")}
    </nav>
    <button class="nav__toggle" id="navToggle" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">
      <span></span><span></span><span></span>
    </button>`;

  // the side menu sits outside the header so it always fills the full screen height
  document.body.insertAdjacentHTML("beforeend", `
    <div class="backdrop" id="backdrop"></div>
    <aside class="drawer" id="drawer" aria-label="Menu">
      <button class="drawer__close" id="drawerClose" type="button" aria-label="Close menu">✕</button>
      <p class="drawer__label">Menu</p>
      ${PAGES.map((p) => `<a href="${p.href}" class="drawer__link ${p.key === current ? "is-active" : ""}">${p.label}</a>`).join("")}
      <div class="drawer__foot">
        <p class="drawer__label">Find me on</p>
        ${socialsHTML()}
      </div>
    </aside>`);

  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("drawer");
  const backdrop = document.getElementById("backdrop");
  const setMenu = (open) => {
    drawer.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(!drawer.classList.contains("is-open")));
  backdrop.addEventListener("click", () => setMenu(false));
  document.getElementById("drawerClose").addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll);
  onScroll();
}

// ---------- 3) Footer ----------
const footer = document.getElementById("site-footer");
if (footer) {
  footer.className = "footer";
  footer.innerHTML = `
    <div class="footer__inner">
      <div class="footer__brand">
        <a href="index.html" class="nav__logo">RASHED<span>.</span></a>
        <p>Student, entrepreneur and edupreneur. Co-Founder &amp; Chief Operating Officer of Bangladesh Olympiad Challenge.</p>
        ${socialsHTML()}
      </div>
      <div>
        <h4>Pages</h4>
        <ul class="footer__links">${PAGES.map((p) => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Contact</h4>
        <div class="footer__contact">
          <a href="mailto:${EMAIL}">${EMAIL}</a>
          <a href="https://www.linkedin.com/in/azizur-rahman-rashed-71a81a405" target="_blank" rel="noopener">LinkedIn profile</a>
          <a href="https://www.facebook.com/rashedrahman864" target="_blank" rel="noopener">Facebook profile</a>
          <a href="https://card.taphex.com/z9q1x4m7n" target="_blank" rel="noopener">Digital visiting card</a>
        </div>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© ${new Date().getFullYear()} Azizur Rahman Rashed</span>
      <a href="#top">Back to top ↑</a>
    </div>`;
}

// ---------- 4) Post cards ----------
//    In a page, each card is one line like:
//    <div class="post" data-type="post" data-url="LINK" data-page="Page name"
//         data-img="assets/posts/picture.jpg" data-caption="Short caption"></div>
//    data-type: post, photo, reel, linkedin.  Optional data-pos="top" shows the top of the picture.
const TYPES = {
  reel:     { label: "Reel",  source: "Facebook", button: "Watch on Facebook" },
  post:     { label: "Post",  source: "Facebook", button: "View post" },
  photo:    { label: "Photo", source: "Facebook", button: "View photo" },
  linkedin: { label: "Post",  source: "LinkedIn", button: "View on LinkedIn" },
};
const SHORT = { "Bangladesh Olympiad Challenge": "BD", "ICD Information Technology Club": "IT" };
const initials = (name) => SHORT[name] || name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

document.querySelectorAll(".post").forEach((card) => {
  const { type, url, page = "", img, pos } = card.dataset;
  const info = TYPES[type] || TYPES.post;
  const caption = card.dataset.caption || `A ${info.label.toLowerCase()} from ${page}`;

  const media = type === "reel"
    ? `<div class="post__media"><iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=312"
         loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen title="Facebook reel"></iframe></div>`
    : `<a class="post__media" href="${url}" target="_blank" rel="noopener">
         <img src="${img}" alt="${caption}" loading="lazy" style="object-position: center ${pos || "center"}" /></a>`;

  card.innerHTML = `
    <div class="post__head">
      <span class="post__avatar">${initials(page)}</span>
      <div class="post__who"><b>${page}</b><small>${info.source} · ${info.label}</small></div>
    </div>
    <p class="post__caption">${caption}</p>
    ${media}
    <a class="link-btn" href="${url}" target="_blank" rel="noopener">${info.button}</a>`;
});

// ---------- 5) Pointing-hand icon on every link pill ----------
const HAND = '<svg class="link-btn__hand" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" stroke="#16050A" stroke-width="1.6" stroke-linejoin="round" d="M10 9.5V4a2 2 0 0 0-4 0v10l-1.6-1.6a2 2 0 0 0-2.8 2.8l3.6 3.6C6.7 20.3 8.6 22 12 22h2a8 8 0 0 0 8-8v-3a2 2 0 0 0-4 0v-1a2 2 0 0 0-4 0V9a2 2 0 0 0-4 0z"/><path fill="none" stroke="#16050A" stroke-width="1.4" stroke-linecap="round" d="M10 9.5V12M14 10v2M18 11v1.5"/></svg>';
document.querySelectorAll(".link-btn").forEach((a) => a.insertAdjacentHTML("beforeend", HAND));

// ---------- 6) Copy-email buttons ----------
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement("textarea");
      t.value = text; document.body.appendChild(t); t.select();
      document.execCommand("copy"); t.remove();
    }
    btn.textContent = "Copied ✓";
    btn.classList.add("is-done");
    setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("is-done"); }, 2000);
  });
});

// ---------- 7) Fade sections in as they scroll into view ----------
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
