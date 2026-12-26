
/* JAVASCRIPT EFFECTS */

.header.scrolled {
    background: rgba(8, 9, 13, 0.95);
    box-shadow: 0 10px 40px rgba(0,0,0,0.2);
}

/* MOBILE MENU BUTTON */

.menu-toggle {
    display: none;
    width: 40px;
    height: 40px;

    background: transparent;
    border: 1px solid var(--border);
    border-radius: 8px;

    cursor: pointer;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 5px;
}

.menu-toggle span {
    display: block;
    width: 19px;
    height: 2px;
    background: white;
    transition: 0.3s;
}

.menu-toggle.active span:first-child {
    transform: translateY(7px) rotate(45deg);
}

.menu-toggle.active span:nth-child(2) {
    opacity: 0;
}

.menu-toggle.active span:last-child {
    transform: translateY(-7px) rotate(-45deg);
}

/* SCROLL REVEAL */

.reveal {
    opacity: 0;
    transform: translateY(35px);
    transition:
        opacity 0.8s ease,
        transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}

/* MOBILE NAVIGATION */

@media (max-width: 650px) {

    .menu-toggle {
        display: flex;
    }

    .nav-links {
        position: absolute;
        top: 75px;
        left: 5%;
        right: 5%;

        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 0;

        padding: 10px 20px;

        background: rgba(15, 16, 25, 0.97);
        backdrop-filter: blur(25px);

        border: 1px solid var(--border);
        border-radius: 14px;

        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);

        transition: 0.3s;
    }

    .nav-links.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    .nav-links a {
        display: block;
        padding: 15px 5px;
        border-bottom: 1px solid var(--border);
    }

    .nav-links li:last-child a {
        border-bottom: none;
    }

}

@media (prefers-reduced-motion: reduce) {

    .reveal {
        opacity: 1;
        transform: none;
        transition: none;
    }

}
