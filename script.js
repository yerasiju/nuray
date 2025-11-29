// Smooth scroll for buttons with data-scroll-to
document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.querySelector(btn.dataset.scrollTo);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Dynamic year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Project view (design page)
const projectView = document.getElementById("project-view");
const projectTitle = document.getElementById("projectTitle");
const projectYear = document.getElementById("projectYear");
const projectTags = document.getElementById("projectTags");
const projectDescription = document.getElementById("projectDescription");
const projectViewClose = document.getElementById("projectViewClose");

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const title = card.dataset.title;
    const year = card.dataset.year;
    const tags = card.dataset.tags;
    const description = card.dataset.description;

    projectTitle.textContent = title;
    projectYear.textContent = year;
    projectTags.textContent = tags;
    projectDescription.textContent = description;

    projectView.classList.add("active");
  });
});

projectViewClose.addEventListener("click", () => {
  projectView.classList.remove("active");
});

// Close project view with ESC key
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    projectView.classList.remove("active");
  }
});

// Click outside content to close
projectView.addEventListener("click", (e) => {
  if (e.target === projectView) {
    projectView.classList.remove("active");
  }
});

// Scroll reveal for elements with .reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Custom cursor
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
});

let outlineX = mouseX;
let outlineY = mouseY;

function animateCursor() {
  outlineX += (mouseX - outlineX) * 0.15;
  outlineY += (mouseY - outlineY) * 0.15;

  cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Make cursor react to interactive elements
const interactiveSelectors = "a, button, .project-card";

document.querySelectorAll(interactiveSelectors).forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursorOutline.style.transform += " scale(1.6)";
  });
  el.addEventListener("mouseleave", () => {
    cursorOutline.style.transform = cursorOutline.style.transform.replace(
      /scale\([^)]+\)/,
      ""
    );
  });
});

