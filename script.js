// Remplacez par votre numéro, chiffres uniquement (ex. 243XXXXXXXXX)
const WHATSAPP = "";

const burger = document.querySelector(".burger");
const menu = document.querySelector("#menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

if (WHATSAPP) {
  document.querySelectorAll("[data-contact]").forEach(a => {
    a.href = "https://wa.me/" + WHATSAPP;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!calme) {
  // Apparition progressive des éléments
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".head, .intro, .project, .steps li, figure, .cta, .cols > div").forEach(el => {
    const rang = [...el.parentElement.children].indexOf(el);
    el.style.transitionDelay = (rang % 4) * 0.1 + "s";
    el.classList.add("reveal");
    el.addEventListener("transitionend", e => {
      if (e.propertyName === "translate") el.style.transitionDelay = "";
    });
    observer.observe(el);
  });

  // La carte recouverte rétrécit légèrement
  const cartes = [...document.querySelectorAll(".service")];
  const empiler = () => {
    cartes.slice(0, -1).forEach((carte, i) => {
      const haut = carte.getBoundingClientRect().top;
      const suivante = cartes[i + 1].getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, 1 - (suivante - haut) / carte.offsetHeight));
      carte.style.transform = `scale(${1 - p * 0.06})`;
      carte.style.filter = `brightness(${1 - p * 0.35})`;
    });
  };
  addEventListener("scroll", () => requestAnimationFrame(empiler), { passive: true });
  addEventListener("resize", empiler);
  empiler();
}
