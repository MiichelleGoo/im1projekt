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