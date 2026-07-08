// Kwiek '78 demo - navigatie, teamtabs en demoformulier

// Mobiel menu
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Teamtabs (programma-pagina)
const tabs = document.querySelectorAll(".team-tab");
const panels = document.querySelectorAll(".team-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    panels.forEach((p) => p.classList.remove("active"));

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    const panel = document.getElementById("panel-" + tab.dataset.team);
    if (panel) panel.classList.add("active");
  });
});

// Lightbox: nieuwsfoto vergroot op de pagina zelf
const photoLink = document.querySelector(".news-photo");
const lightbox = document.getElementById("lightbox");

if (photoLink && lightbox) {
  const lightboxImg = lightbox.querySelector("img");

  photoLink.addEventListener("click", (event) => {
    event.preventDefault();
    lightboxImg.src = photoLink.href;
    lightboxImg.alt = photoLink.querySelector("img").alt;
    lightbox.hidden = false;
  });

  lightbox.addEventListener("click", () => {
    lightbox.hidden = true;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") lightbox.hidden = true;
  });
}

// Aanmeldformulier: demo, verstuurt niets
const memberForm = document.querySelector(".member-form");

if (memberForm) {
  memberForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const success = memberForm.querySelector(".form-success");
    if (success) {
      success.classList.add("visible");
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}
