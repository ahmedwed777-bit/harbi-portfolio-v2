/* =========================================
   HARBI PORTFOLIO — MAIN INTERACTIONS
========================================= */

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const scrollProgress = document.getElementById("scrollProgress");
const currentYear = document.getElementById("currentYear");

/* 1. Theme management */
const THEME_KEY = "harbi-portfolio-theme";

function getPreferredTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        );
        themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }

    document.querySelector('meta[name="theme-color"]')?.setAttribute(
        "content",
        theme === "dark" ? "#111827" : "#f6f8fc"
    );
}

applyTheme(getPreferredTheme());

themeToggle?.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    applyTheme(currentTheme === "dark" ? "light" : "dark");
});

/* 2. Mobile navigation */
function closeMenu() {
    if (!mainNav || !menuToggle) return;
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav?.classList.toggle("is-open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

mainNav?.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", event => {
    if (!mainNav || !menuToggle) return;
    if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeMenu();
});

/* 3. Motion system: hero entrance + scroll reveal */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Apply reveal behaviour to meaningful homepage content without changing the HTML.
const revealTargets = [
    ".tech-heading", ".tech-list > *",
    ".about-grid > *",
    ".projects-preview .section-top > *", ".project-placeholder",
    ".contact-inner > *", ".site-footer .footer-content > *"
];

if (!reduceMotion) {
    revealTargets.forEach(selector => {
        document.querySelectorAll(selector).forEach((element, index) => {
            element.classList.add("reveal");
            element.style.setProperty("--reveal-delay", `${Math.min(index * 90, 360)}ms`);
        });
    });

    // Stagger the hero content on the first page load.
    const heroItems = document.querySelectorAll(
        ".hero-content > *, .hero-visual, .hero-bottom"
    );
    heroItems.forEach((element, index) => {
        element.classList.add("hero-enter");
        element.style.setProperty("--enter-delay", `${index * 110}ms`);
    });
}

const revealElements = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(element => element.classList.add("is-visible"));
} else if (revealElements.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealElements.forEach(element => revealObserver.observe(element));
}

/* 4. Scroll progress */
function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;
    scrollProgress.style.width = `${Math.min(progress, 100)}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

/* 5. Active navigation — observe only sections with matching nav links */
const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
const observedSections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(section => section && section.matches("section[id]"));

function setActiveLink(id) {
    navLinks.forEach(link => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", isActive);
        if (isActive) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
}

if ("IntersectionObserver" in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
        const visibleEntries = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]) setActiveLink(visibleEntries[0].target.id);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.1, 0.25, 0.5] });

    observedSections.forEach(section => sectionObserver.observe(section));
}

/* 6. Current year */
if (currentYear) currentYear.textContent = new Date().getFullYear();

/* 7. Home navigation always returns to the actual hero section */
document.querySelectorAll('a[href="#home"]').forEach(homeLink => {
    homeLink.addEventListener("click", () => {
        setActiveLink("home");
    });
});
