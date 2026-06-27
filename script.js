const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const form = document.querySelector(".booking-form");

toggle?.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open navigation");
  });
});

form?.addEventListener("submit", (event) => {
  const requiredFields = form.querySelectorAll("[required]");
  const missing = Array.from(requiredFields).some((field) => !field.value.trim());

  if (!missing) return;

  event.preventDefault();
  requiredFields.forEach((field) => {
    field.toggleAttribute("aria-invalid", !field.value.trim());
  });
});
