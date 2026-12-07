// TIME AURA — interactions and motion
const progress = document.getElementById("scrollProgress");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${amount}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections gently as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

// Question form: mailto works without a backend. Change the address below.
const questionForm = document.getElementById("questionForm");
const questionInput = document.getElementById("questionInput");
const formHint = document.getElementById("formHint");
const CONTACT_EMAIL = "hello@timeaura.example"; // Replace with your real email.

questionForm.addEventListener("submit", event => {
  event.preventDefault();
  const question = questionInput.value.trim();
  if (!question) return;
  if (CONTACT_EMAIL.endsWith(".example")) {
    formHint.textContent = "Demo mode: add your email address in script.js to receive questions.";
    questionInput.value = "";
    return;
  }
  const subject = encodeURIComponent("A question for TIME AURA");
  const body = encodeURIComponent(question);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  formHint.textContent = "Your email app should open with your question ready to send.";
});

// A tiny pointer parallax on the hero artwork (disabled for touch/reduced motion).
const heroArt = document.querySelector(".hero-art");
if (heroArt && window.matchMedia("(pointer:fine) and (prefers-reduced-motion: no-preference)").matches) {
  heroArt.addEventListener("mousemove", event => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const planet = heroArt.querySelector(".planet");
    planet.style.transform = `translate(${x * 9}px, ${y * 9}px)`;
  });
  heroArt.addEventListener("mouseleave", () => {
    heroArt.querySelector(".planet").style.transform = "translate(0, 0)";
  });
}
