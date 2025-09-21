// Simple input animation on focus
const searchInput = document.querySelector("main input");

searchInput.addEventListener("focus", () => {
    searchInput.placeholder = "e.g. Pizza, Biryani, Domino's...";
});

searchInput.addEventListener("blur", () => {
    searchInput.placeholder = "Search for resturant, cuisine or a dish";
});

// Header link fade-in effect on load
window.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("header ul li a");
    links.forEach((link, i) => {
        setTimeout(() => {
            link.style.opacity = 1;
            link.style.transform = "translateY(0)";
        }, i * 200);
    });
});
