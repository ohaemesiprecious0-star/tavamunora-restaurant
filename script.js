// ==============================
// TAVAMUNORA MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

if (menuToggle && primaryNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = primaryNav.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    primaryNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            primaryNav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

}