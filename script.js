const sections = [...document.querySelectorAll("#home, main section[id]")];
const sectionLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const backToTop = document.querySelector(".back-to-top");
const revealTargets = [...document.querySelectorAll(".section .container")];
const themeOptions = [...document.querySelectorAll(".theme-option")];
const themeMeta = document.querySelector('meta[name="theme-color"]');
const savedTheme = localStorage.getItem("portfolio-theme");
const timeLabel = document.querySelector(".time-label");
const liveTime = document.querySelector(".live-time");
const clockFormats = new Intl.DateTimeFormat([], {
    hour: "numeric",
    minute: "2-digit"
});
const hour = new Date().getHours();
const initialTheme = savedTheme === "night" || savedTheme === "day"
    ? savedTheme
    : hour >= 18 || hour < 5 ? "night" : "day";

const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);

    themeOptions.forEach((option) => {
        option.setAttribute("aria-pressed", String(option.dataset.theme === theme));
    });

    if (themeMeta) {
        themeMeta.setAttribute("content", theme === "night" ? "#171412" : "#29231f");
    }

    if (timeLabel) {
        timeLabel.textContent = theme === "night"
            ? "Night calm"
            : "Noon light";
    }
};

const updateClock = () => {
    if (!liveTime) return;
    const now = new Date();
    liveTime.dateTime = now.toISOString();
    liveTime.textContent = clockFormats.format(now);
};

themeOptions.forEach((option) => {
    option.addEventListener("click", () => setTheme(option.dataset.theme));
});

setTheme(initialTheme);
updateClock();
window.setInterval(updateClock, 30000);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealTargets.forEach((target) => {
        target.dataset.reveal = "";
        revealObserver.observe(target);
    });

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            sectionLinks.forEach((link) => {
                if (link.hash === `#${entry.target.id}`) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    }, {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0
    });

    sections.forEach((section) => sectionObserver.observe(section));
    document.documentElement.classList.add("js-enabled");
} else {
    revealTargets.forEach((target) => target.classList.add("is-visible"));
}

if (backToTop) {
    const updateBackToTop = () => {
        backToTop.classList.toggle("is-visible", window.scrollY > 500);
    };

    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, { passive: true });
}
