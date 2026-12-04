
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

}, { passive: true });


/* =================================
   MOBILE MENU
================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

  const menuIcon = menuBtn.querySelector("i");

  menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    if (menuIcon) {
      menuIcon.classList.toggle("fa-bars", !isOpen);
      menuIcon.classList.toggle("fa-xmark", isOpen);
    }

    menuBtn.setAttribute("aria-expanded", String(isOpen));

  });

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("active");

      if (menuIcon) {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
      }

      menuBtn.setAttribute("aria-expanded", "false");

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
   HEXAGON COLLAGE
   CSS HANDLES ALL HOVER EFFECTS

   No pointermove transform here.
================================= */

const heroPieces = document.querySelectorAll(".hero-piece");

heroPieces.forEach(piece => {

  piece.addEventListener("pointerenter", () => {
    piece.classList.add("is-hovered");
  });

  piece.addEventListener("pointerleave", () => {
    piece.classList.remove("is-hovered");
  });

});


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


/* =================================
   INITIALIZATION
================================= */

document.addEventListener("DOMContentLoaded", () => {

  if (navbar && window.scrollY > 50) {
    navbar.classList.add("scrolled");
  }

});
