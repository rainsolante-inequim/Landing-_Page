const covers = ["ca1.jpeg", "ca2.jpeg", "images.png"];
const carousel = document.getElementById("carrosel");
let i = 0;

function show(n) {
    i = (n + covers.length) % covers.length;
    carousel.style.backgroundImage = `url(${covers[i]})`;
}

document.getElementById("prev").addEventListener("click", () => show(i - 1));
document.getElementById("next").addEventListener("click", () => show(i + 1));

show(0);















    