// ========================================
// MOBILE NAVIGATION
// ========================================

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.getElementById("navLinks");


// Open / Close mobile menu

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

});


// Close menu after clicking a link

const navItems =
    document.querySelectorAll(".nav-links a");


navItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

    });

});


// ========================================
// CLOSE MENU OUTSIDE
// ========================================

document.addEventListener("click", (event) => {

    const clickedMenu =
        navLinks.contains(event.target);

    const clickedButton =
        menuBtn.contains(event.target);


    if (
        !clickedMenu &&
        !clickedButton
    ) {

        navLinks.classList.remove("open");

    }

});


// ========================================
// CURRENT YEAR
// ========================================

const footer =
    document.querySelector("footer p");


if (footer) {

    const year =
        new Date().getFullYear();

    footer.textContent =
        `© ${year} Manish Kumar. Built with HTML, CSS & JavaScript.`;

}