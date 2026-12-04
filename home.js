
/* =================================
   TAB SYSTEM
================================= */

const tabLinks = document.getElementsByClassName("tab-links");
const tabContents = document.getElementsByClassName("tab-contents");

function opentab(tabname, clickedElement) {

    for (const tabLink of tabLinks) {
        tabLink.classList.remove("active-link");
    }

    for (const tabContent of tabContents) {
        tabContent.classList.remove("active-tab");
    }

    const activeElement =
        clickedElement || window.event?.currentTarget;

    if (activeElement) {
        activeElement.classList.add("active-link");
    }

    const selectedTab = document.getElementById(tabname);

    if (selectedTab) {
        selectedTab.classList.add("active-tab");
    }
}


/* =================================
   NAVBAR SCROLL ANIMATION
================================= */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* =================================
   MOBILE MENU
================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    const menuIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {

            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");

        } else {

            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");

        }

    });

    // Close menu after selecting a link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");

        });

    });

}


/* =================================
   PAGE NAVIGATION
================================= */

function go(url) {
    window.location.href = url;
}


/* =================================
   SIX IMAGE CURSOR ANIMATION
================================= */

const heroPieces = document.querySelectorAll(".hero-piece");

const isMouseDevice = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (isMouseDevice) {

    heroPieces.forEach(piece => {

        piece.addEventListener("pointermove", (e) => {

            const rect = piece.getBoundingClientRect();

            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 12;
            const rotateX = (0.5 - y) * 12;

            piece.style.transform = `
                translateY(-8px)
                scale(1.045)
                perspective(600px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
            `;

        });

        piece.addEventListener("pointerleave", () => {

            piece.style.transform = "";

        });

    });

}


/* =================================
   IMAGE PROTECTION
================================= */

document.addEventListener("contextmenu", (e) => {

    if (e.target.tagName === "IMG") {
        e.preventDefault();
    }

});


document.addEventListener("dragstart", (e) => {

    if (e.target.tagName === "IMG") {
        e.preventDefault();
    }

});


document.addEventListener("touchstart", (e) => {

    if (
        e.target.tagName === "IMG" &&
        !e.target.closest(".logo")
    ) {
        e.preventDefault();
    }

}, { passive: false });
