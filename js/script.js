
/* Home-Seite immer ganz oben starten */

history.scrollRestoration = "manual";

if (document.querySelector(".hero")) {
    window.addEventListener("pageshow", () => {
        window.scrollTo(0, 0);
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


/* Buttons: Sanft zur nächsten Section scrollen */

document.querySelectorAll(".hero-button").forEach(button => {
    button.addEventListener("click", function () {
        const naechsteSection = button.closest("section").nextElementSibling;

        if (naechsteSection) {
            naechsteSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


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


/* Burgermenü Mobile */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#hauptnavigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const offen = navigation.classList.toggle("menu-open");

        menuButton.setAttribute("aria-expanded", offen);
        menuButton.setAttribute(
            "aria-label",
            offen ? "Menü schliessen" : "Menü öffnen"
        );
    });

    /* Menü beim Klicken auf einen Link schliessen */
    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("menu-open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Menü öffnen");
        });
    });
}
