// Mobile nav
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // close on link click (mobile)
  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();


// ✅ Contact form -> opens WhatsApp with the message (Option 2)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fd = new FormData(contactForm);
    const name = (fd.get("name") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();

    // Your WhatsApp number (no + sign)
    const phone = "2349156210729";

    const text =
      `Hello Amaechi, I’m ${name}.\n` +
      `Email: ${email}\n\n` +
      `Message:\n${message}`;

    const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(waLink, "_blank");
    contactForm.reset();
  });
}


// Preview modal (iframe)
const modal = document.getElementById("previewModal");
const modalFrame = document.getElementById("modalFrame");
const modalClose = document.getElementById("modalClose");
const modalOpen = document.getElementById("modalOpen");
const modalTitle = document.getElementById("modalTitle");

function openModal(url) {
  if (!modal || !modalFrame || !modalOpen || !modalTitle) return;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  modalFrame.src = url;
  modalOpen.href = url;

  try {
    const host = new URL(url).hostname.replace("www.", "");
    modalTitle.textContent = `Preview — ${host}`;
  } catch {
    modalTitle.textContent = "Preview";
  }

  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!modal || !modalFrame) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalFrame.src = "";
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-preview]").forEach(btn => {
  btn.addEventListener("click", () => openModal(btn.getAttribute("data-preview")));
});

if (modalClose) modalClose.addEventListener("click", closeModal);

if (modal) {
  modal.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.getAttribute && target.getAttribute("data-close") === "true") {
      closeModal();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
