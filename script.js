// Add Shourov's personal details here whenever ready — they will automatically appear in the Contact section!
const PROFILE_CONFIG = {
  videoEmbedUrl: "https://www.youtube.com/embed/Yg8gBAMRxMY",
  email: "",    // e.g. "shourov@example.com"
  github: "",   // e.g. "https://github.com/username"
  linkedin: "", // e.g. "https://linkedin.com/in/username"
};

// Populate optional contact links if filled in
function setOptionalLink(rowId, linkId, value, hrefPrefix = "") {
  if (!value) return;
  const row = document.getElementById(rowId);
  const link = document.getElementById(linkId);
  if (row && link) {
    link.href = hrefPrefix ? hrefPrefix + value : value;
    link.textContent = value.replace(/^https?:\/\//, "");
    row.style.display = "flex";
  }
}
setOptionalLink("email-row", "email-link", PROFILE_CONFIG.email, "mailto:");
setOptionalLink("github-row", "github-link", PROFILE_CONFIG.github);
setOptionalLink("linkedin-row", "linkedin-link", PROFILE_CONFIG.linkedin);

// Theme toggle (defaults to warm editorial light paper!)
const html = document.documentElement;
const savedTheme = localStorage.getItem("shourov-editorial-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  html.setAttribute("data-theme", savedTheme);
}
document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
  html.setAttribute("data-theme", next);
  localStorage.setItem("shourov-editorial-theme", next);
});

// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinks?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  });
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Active nav link
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  let current = "";
  sections.forEach((sec) => { if (y >= sec.offsetTop) current = sec.id; });
  navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
}, { passive: true });

// Project filter tabs
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const cats = (card.dataset.cat || "").split(" ");
      card.classList.toggle("hidden", filter !== "all" && !cats.includes(filter));
    });
  });
});

// Lightbox modal
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbCap = document.getElementById("lightbox-cap");
function closeLightbox() { lightbox.classList.remove("open"); lbImg.src = ""; }
document.querySelectorAll(".lightbox-trigger").forEach((el) => {
  el.addEventListener("click", () => {
    lbImg.src = el.dataset.src;
    lbCap.textContent = el.dataset.caption || "";
    lightbox.classList.add("open");
  });
});
document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

// Video modal
const videoModal = document.getElementById("video-modal");
const videoBody = document.getElementById("video-modal-body");
function openVideo() {
  videoBody.innerHTML = `<iframe src="${PROFILE_CONFIG.videoEmbedUrl}?autoplay=1&rel=0" title="MD Hassanuzzaman Shourov Portfolio Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  videoModal.classList.add("open");
}
function closeVideo() { videoModal.classList.remove("open"); videoBody.innerHTML = ""; }
document.getElementById("open-video-btn")?.addEventListener("click", openVideo);
document.getElementById("hero-video-btn")?.addEventListener("click", openVideo);
document.getElementById("film-play-btn")?.addEventListener("click", openVideo);
document.getElementById("film-poster-btn")?.addEventListener("click", openVideo);
document.getElementById("contact-video-btn")?.addEventListener("click", openVideo);
document.getElementById("video-close")?.addEventListener("click", closeVideo);
videoModal?.addEventListener("click", (e) => { if (e.target === videoModal) closeVideo(); });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeLightbox(); closeVideo(); }
});
