
// Current year in website footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Jackson T. Amara. All Rights Reserved.`;
}

// Smooth navigation
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigating to:", this.getAttribute("href"));
    });
});
