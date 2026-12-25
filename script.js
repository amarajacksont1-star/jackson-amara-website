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

// Back to Top button
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    function controlBackToTopButton() {
        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    }

    window.addEventListener("scroll", controlBackToTopButton);

    controlBackToTopButton();

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
