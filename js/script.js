/* Home-Seite immer ganz oben starten */

history.scrollRestoration = "manual";

if (document.querySelector(".hero")) {
    window.addEventListener("pageshow", () => {
        window.scrollTo(0, 0);
        i = 0;
    });
}


/* Lightmode und Darkmode */

const themeButton = document.querySelector(".sonne-mond");

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);

    if (themeButton) {
        themeButton.setAttribute(
            "aria-label",
            theme === "dark" ? "Lightmode aktivieren" : "Darkmode aktivieren"
        );
    }
}

setTheme(localStorage.getItem("theme") || "light");

if (themeButton) {
    themeButton.addEventListener("click", () => {
        const theme = document.documentElement.dataset.theme;
        setTheme(theme === "light" ? "dark" : "light");
    });
}


/* Button scrollen */

document.querySelectorAll(".hero-button").forEach(button => {
    button.addEventListener("click", function () {
        const naechsteSection = button.closest("section").nextElementSibling;

        if (naechsteSection) {
            i = sections.indexOf(naechsteSection);

            naechsteSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* Automatisches Scrollen von der Home-Seite */

const sections = [...document.querySelectorAll("main > section")];
let i = 0, scrolling = false;

window.addEventListener("wheel", e => {
    if (sections.length < 2) return;

    e.preventDefault();
    if (scrolling || !e.deltaY) return;

    i = Math.max(0, Math.min(i + Math.sign(e.deltaY), sections.length - 1));
    scrolling = true;

    if (i === 0) {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } else {
        sections[i].scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    setTimeout(() => scrolling = false, 1200);
}, { passive: false });



/* Automatischer Blumenstrauss-Slider */

const blumen = document.querySelectorAll(".bouquet-blumen");
let nummer = 0;

setInterval(() => {
    blumen.forEach((bild, index) => {
        bild.style.opacity = 0;

        setTimeout(() => {
            const bildNummer = (nummer + index) % 10 + 1;
            bild.src = `img/${bildNummer}.strauss.png`;
            bild.alt = `Blumenstrauss ${bildNummer}`;
            bild.style.opacity = 1;
        }, 500);
    });

    nummer = (nummer + 1) % 10;
}, 4000);
