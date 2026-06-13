const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
const revealItems = Array.from(document.querySelectorAll(".reveal"));
const yearButtons = Array.from(document.querySelectorAll("[data-year]"));
const financePanel = document.querySelector("[data-finance-panel]");

const financeData = [
  [
    ["营收", "¥500万", ""],
    ["毛利", "¥375万", ""],
    ["EBITDA", "-¥225万", "negative"],
    ["EBITDA率", "-45%", "negative"],
  ],
  [
    ["营收", "¥3,000万", ""],
    ["毛利", "¥2,400万", ""],
    ["EBITDA", "¥600万", ""],
    ["EBITDA率", "20%", ""],
  ],
  [
    ["营收", "¥1亿", ""],
    ["毛利", "¥8,200万", ""],
    ["EBITDA", "¥3,200万", ""],
    ["EBITDA率", "32%", ""],
  ],
];

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  header.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(item);
});

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const navObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
);

sections.forEach((section) => navObserver.observe(section));

yearButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const yearIndex = Number(button.dataset.year);

    yearButtons.forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });

    if (!financePanel || !financeData[yearIndex]) return;

    financePanel.innerHTML = financeData[yearIndex]
      .map(
        ([label, value, tone]) => `
          <article>
            <span>${label}</span>
            <strong class="${tone}">${value}</strong>
          </article>
        `
      )
      .join("");
  });
});
