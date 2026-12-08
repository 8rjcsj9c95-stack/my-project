"use strict";

document.documentElement.classList.add("js");

const header = document.getElementById("header");
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav__link");
const sections = document.querySelectorAll("main section[id]");
const toTop = document.getElementById("toTop");
const form = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

/* Мобильді мәзір */
function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Мәзірді жабу" : "Мәзірді ашу");
}

burger.addEventListener("click", () => {
  setMenu(!nav.classList.contains("open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

document.addEventListener("click", (event) => {
  if (!header.contains(event.target)) setMenu(false);
});

/* Айналдыру: header көлеңкесі, белсенді сілтеме, жоғарыға батырмасы */
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 10);
  toTop.classList.toggle("show", window.scrollY > 500);

  let currentId = "home";
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 150) {
      currentId = section.id;
    }
  });

  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5;
  if (atBottom) currentId = "contact";

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});

/* Жаңалықтардағы «Толығырақ» батырмасы */
document.querySelectorAll(".link-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const text = document.getElementById(button.getAttribute("aria-controls"));
    const willOpen = text.hidden;

    text.hidden = !willOpen;
    button.setAttribute("aria-expanded", String(willOpen));
    button.textContent = willOpen ? "Жасыру" : "Толығырақ";
  });
});

/* Пайда болу анимациясы */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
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

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

/* Сурет жүктелмесе, орнында көк градиент қалады */
document.querySelectorAll(".image-box img").forEach((img) => {
  const hide = () => {
    img.style.visibility = "hidden";
  };

  img.addEventListener("error", hide);
  if (img.complete && img.naturalWidth === 0 && img.loading !== "lazy") hide();
});

/* Форманы тексеру */
const validators = {
  name: (value) => (value.length >= 2 ? "" : "Атыңыз кемінде 2 таңбадан тұруы керек."),
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? "" : "Дұрыс email енгізіңіз.",
  message: (value) =>
    value.length >= 10 ? "" : "Хабарлама кемінде 10 таңбадан тұруы керек."
};

function validateField(field) {
  const error = validators[field.name](field.value.trim());

  document.getElementById(`${field.name}Error`).textContent = error;
  field.classList.toggle("invalid", error !== "");
  field.setAttribute("aria-invalid", String(error !== ""));

  return error === "";
}

const fields = Array.from(form.querySelectorAll("input, textarea"));

fields.forEach((field) => {
  field.addEventListener("input", () => {
    formSuccess.textContent = "";
    if (field.classList.contains("invalid")) validateField(field);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.textContent = "";

  const invalidFields = fields.filter((field) => !validateField(field));

  if (invalidFields.length > 0) {
    invalidFields[0].focus();
    return;
  }

  formSuccess.textContent =
    "✅ Деректер тексеруден өтті. Бұл демо форма, хабарлама әзірге жіберілмейді.";
});

/* Footer-дегі жыл */
document.getElementById("year").textContent = new Date().getFullYear();
