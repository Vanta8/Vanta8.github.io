
/* =========================================
   VANTA® — INTERACTIVE EXPERIENCE
   script.js
========================================= */


/* 01 — ELEMENTE */

const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

const revealElements = document.querySelectorAll(".reveal");
const footerYear = document.querySelector("#year");


/* 02 — MOBILES MENÜ */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        navLinks.classList.toggle("open", !isOpen);

    });


    // Menü schließen, wenn ein Link angeklickt wird

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            navLinks.classList.remove("open");

        });

    });


    // Menü schließen, wenn Escape gedrückt wird

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            navLinks.classList.remove("open");

        }

    });

}


/* 03 — HEADER BEIM SCROLLEN */

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 30) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


/* 04 — SCROLL ANIMATIONEN */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("is-visible");

    });

}


/* 05 — FOOTER JAHR */

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}


/* 06 — SMOOTH SCROLL FÜR INTERNE LINKS */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
        });

    });

});


/* 07 — PROJEKTKARTEN */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    const image = card.querySelector(".project-image img");

    if (!image) return;

    card.addEventListener("mouseenter", () => {

        image.style.filter = "saturate(1.05)";

    });

    card.addEventListener("mouseleave", () => {

        image.style.filter = "";

    });

});


/* 08 — BUTTON FEEDBACK */

const actionButtons = document.querySelectorAll(
    ".primary-button, .nav-button"
);

actionButtons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.willChange = "transform";

    });

    button.addEventListener("mouseleave", () => {

        button.style.willChange = "auto";

    });

});


/* 09 — BILDER LADESTATUS */

const images = document.querySelectorAll("img");

images.forEach(image => {

    image.addEventListener("error", () => {

        image.style.opacity = "0.35";

    });

    image.addEventListener("load", () => {

        image.style.opacity = "1";

    });

});


/* 10 — SEITENSTART */

document.addEventListener("DOMContentLoaded", () => {

    document.body.classList.add("page-loaded");

});

console.log("VANTA® — Website erfolgreich geladen.");
