/* Button scrollen*/

document.querySelectorAll(".hero-button").forEach(button => {
    button.addEventListener("click", function () {
        window.scrollBy({
            top: window.innerHeight,
            behavior: "smooth"
        });
    });
});


/* Automatisches Scrollen von der Home-Seite*/

const sections = [...document.querySelectorAll("main > section")];
let i = 0, scrolling = false;

window.addEventListener("wheel", e => {
    if (sections.length < 2) return;
    e.preventDefault();
    if (scrolling || !e.deltaY) return;

    i = Math.max(0, Math.min(i + Math.sign(e.deltaY), sections.length - 1));
    scrolling = true;
    sections[i].scrollIntoView({ behavior: "smooth" });
    setTimeout(() => scrolling = false, 1200);
}, { passive: false });

/*Bilder Slider*/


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
