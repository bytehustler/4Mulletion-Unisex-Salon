/* =====================================================================
   EDITABLE CONTENT: 4Mulletion Unisex Salon (concept demo)
   Nothing below has been confirmed by the owner. Replace the placeholders
   once real details are supplied.
   - verified: false  -> shows a "To confirm" tag. Set to true when confirmed.
   - Remove a service by deleting its object. Add one by copying an object.
   - Gallery: save photos in an /images folder and set `image`
     (for example "images/salon-1.jpg"). Use only photos the owner owns
     or has permission to use.
   ===================================================================== */
const SITE = {
  services: [
    { name: "Service name", text: "Short description to be added by the owner.", price: "Price: call to confirm", verified: false },
    { name: "Service name", text: "Short description to be added by the owner.", price: "Price: call to confirm", verified: false },
    { name: "Service name", text: "Short description to be added by the owner.", price: "Price: call to confirm", verified: false },
    { name: "Service name", text: "Short description to be added by the owner.", price: "Price: call to confirm", verified: false },
    { name: "Service name", text: "Short description to be added by the owner.", price: "Price: call to confirm", verified: false },
    { name: "Service name", text: "Short description to be added by the owner.", price: "Price: call to confirm", verified: false }
  ],

  gallery: [
    { caption: "Salon interior (photo placeholder)", image: "" },
    { caption: "Styling area (photo placeholder)", image: "" },
    { caption: "Reception (photo placeholder)", image: "" },
    { caption: "Work sample (photo placeholder)", image: "" },
    { caption: "Salon detail (photo placeholder)", image: "" }
  ]
};

/* ------------------------------ helpers ------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tag = v => (v ? "" : ' <span class="tag">To confirm</span>');

const SVC_ICON = '<svg class="svc-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="17" r="2.6"/><circle cx="6" cy="7" r="2.6"/><path d="M8 8.6l12 9M8 15.4l12-9"/></svg>';
const TILE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="9" cy="10.5" r="1.8"/><path d="M3 17l5.500-4.500 4 3.200 3-2.200L21 16"/></svg>';

/* ------------------------------ render ------------------------------ */
function renderServices() {
  const el = document.getElementById("svcGrid");
  if (!el) return;
  if (!SITE.services.length) {
    el.innerHTML = '<p class="empty">No services listed yet. Call the salon to ask what is available.</p>';
    return;
  }
  el.innerHTML = SITE.services.map(s => `
    <article class="svc reveal">
      ${SVC_ICON}
      <h3>${esc(s.name)}${tag(s.verified)}</h3>
      <p>${esc(s.text)}</p>
      <span class="svc-price">${esc(s.price)}</span>
    </article>`).join("");
}

function renderGallery() {
  const el = document.getElementById("galGrid");
  if (!el) return;
  el.innerHTML = SITE.gallery.map(g => `
    <figure class="tile reveal" style="margin:0">
      ${g.image ? `<img src="${esc(g.image)}" alt="${esc(g.caption)}" loading="lazy">` : TILE_ICON}
      <span>${esc(g.caption)}</span>
    </figure>`).join("");
}

/* ------------------------------- nav ------------------------------- */
function initNav() {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const links = document.getElementById("links");
  const sync = () => nav.classList.toggle("solid", window.scrollY > 40 || links.classList.contains("open"));
  const setOpen = open => {
    links.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    sync();
  };
  burger.addEventListener("click", () => setOpen(!links.classList.contains("open")));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  window.addEventListener("scroll", sync, { passive: true });
  sync();
}

/* ------------------------------ reveal ------------------------------ */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach(i => i.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const idx = Array.from(e.target.parentElement.children).indexOf(e.target);
      e.target.style.transitionDelay = Math.min(idx, 5) * 70 + "ms";
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  items.forEach(i => io.observe(i));
}

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderGallery();
  initNav();
  initReveal();
});
