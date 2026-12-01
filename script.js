// ==================================================
// SURAJIT MANNA - PERSONAL PORTFOLIO
// Advanced Interactive JavaScript
// ==================================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Surajit Manna's Portfolio Loaded Successfully!");

    // ==================================================
    // 1. MULTIPLE ROLE TYPING ANIMATION
    // ==================================================

    const roleElement = document.querySelector(
        ".hero-content h2"
    );

    if (roleElement) {

        const roles = [
            "Aspiring Marketing Analyst",
            "Data Analyst",
            "Business Analyst"
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentRole = roles[roleIndex];

            if (!deleting) {

                roleElement.textContent =
                    currentRole.substring(0, charIndex + 1);

                charIndex++;

                if (charIndex === currentRole.length) {

                    deleting = true;

                    setTimeout(typeEffect, 1500);
                    return;
                }

            } else {

                roleElement.textContent =
                    currentRole.substring(0, charIndex - 1);

                charIndex--;

                if (charIndex === 0) {

                    deleting = false;

                    roleIndex =
                        (roleIndex + 1) % roles.length;
                }
            }

            setTimeout(
                typeEffect,
                deleting ? 45 : 90
            );
        }

        roleElement.textContent = "";

        typeEffect();
    }


    // ==================================================
    // 2. SMOOTH SCROLLING
    // ==================================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // ==================================================
    // 3. SCROLL PROGRESS BAR
    // ==================================================

    const progressBar = document.createElement("div");

    progressBar.id = "scroll-progress";

    Object.assign(progressBar.style, {
        position: "fixed",
        top: "0",
        left: "0",
        height: "4px",
        width: "0%",
        background: "linear-gradient(90deg, #00c6ff, #0072ff)",
        zIndex: "99999",
        transition: "width 0.1s linear"
    });

    document.body.appendChild(progressBar);

    function updateProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            scrollHeight > 0
                ? (scrollTop / scrollHeight) * 100
                : 0;

        progressBar.style.width = progress + "%";
    }


    // ==================================================
    // 4. BACK TO TOP BUTTON
    // ==================================================

    const topButton = document.createElement("button");

    topButton.innerHTML = "&#8593;";

    topButton.id = "back-to-top";

    topButton.setAttribute(
        "aria-label",
        "Back to top"
    );

    Object.assign(topButton.style, {

        position: "fixed",
        bottom: "25px",
        right: "25px",
        width: "45px",
        height: "45px",
        borderRadius: "50%",
        border: "none",
        background: "#007bff",
        color: "white",
        fontSize: "25px",
        cursor: "pointer",
        display: "none",
        zIndex: "9999",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        transition: "all 0.3s ease"

    });

    document.body.appendChild(topButton);

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ==================================================
    // 5. SCROLL REVEAL ANIMATION
    // ==================================================

    const revealElements = document.querySelectorAll(
        "section, .project-card, .skill-card, .timeline-item"
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

    });

    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    revealObserver.unobserve(entry.target);
                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    // ==================================================
    // 6. ACTIVE NAVIGATION HIGHLIGHT
    // ==================================================

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(
        "nav a, header a"
    );

    const sectionObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    navLinks.forEach(link => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            "#" + currentId
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        },

        {
            threshold: 0.35
        }

    );

    sections.forEach(section => {

        if (section.id) {

            sectionObserver.observe(section);

        }

    });


    // ==================================================
    // 7. DARK / LIGHT MODE
    // ==================================================

    const themeButton = document.createElement("button");

    themeButton.id = "theme-toggle";

    themeButton.setAttribute(
        "aria-label",
        "Toggle dark and light mode"
    );

    Object.assign(themeButton.style, {

        position: "fixed",
        top: "85px",
        right: "20px",
        width: "45px",
        height: "45px",
        borderRadius: "50%",
        border: "none",
        background: "#333",
        color: "white",
        fontSize: "21px",
        cursor: "pointer",
        zIndex: "9998",
        boxShadow: "0 3px 10px rgba(0,0,0,0.2)"

    });

    document.body.appendChild(themeButton);

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

    }

    function updateThemeButton() {

        themeButton.textContent =
            document.body.classList.contains("dark-mode")
                ? "☀️"
                : "🌙";

    }

    updateThemeButton();

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const currentTheme =
            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

        localStorage.setItem(
            "portfolio-theme",
            currentTheme
        );

        updateThemeButton();

    });


    // ==================================================
    // 8. PROJECT CARD HOVER EFFECT
    // ==================================================

    const projectCards = document.querySelectorAll(
        ".project-card"
    );

    projectCards.forEach(card => {

        card.addEventListener("mouseenter", function () {

            this.style.transform = "translateY(-8px)";

            this.style.transition =
                "transform 0.3s ease, box-shadow 0.3s ease";

            this.style.boxShadow =
                "0 12px 25px rgba(0,0,0,0.15)";

        });

        card.addEventListener("mouseleave", function () {

            this.style.transform = "translateY(0)";

            this.style.boxShadow = "";

        });

    });


    // ==================================================
    // 9. INTERACTIVE BUTTON EFFECTS
    // ==================================================

    const buttons = document.querySelectorAll(
        "button, .btn"
    );

    buttons.forEach(button => {

        button.addEventListener("mouseenter", function () {

            this.style.transition = "0.3s ease";

        });

        button.addEventListener("mousedown", function () {

            this.style.transform = "scale(0.96)";

        });

        button.addEventListener("mouseup", function () {

            this.style.transform = "scale(1)";

        });

    });


    // ==================================================
    // 10. DYNAMIC COPYRIGHT YEAR
    // ==================================================

    const copyright = document.querySelector(
        ".copyright"
    );

    if (copyright) {

        copyright.textContent =
            "© " + new Date().getFullYear() +
            " Surajit Manna. All Rights Reserved.";

    }


    // ==================================================
    // 11. SCROLL EVENT
    // ==================================================

    window.addEventListener("scroll", function () {

        updateProgress();

        if (window.scrollY > 300) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    }, { passive: true });


    // ==================================================
    // 12. ADD ANIMATION STYLES
    // ==================================================

    const animationStyle = document.createElement("style");

    animationStyle.textContent = `

        .reveal {
            opacity: 0;
            transform: translateY(35px);
            transition: opacity 0.8s ease,
                        transform 0.8s ease;
        }

        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }

        nav a.active,
        header a.active {
            color: #007bff;
            transition: color 0.3s ease;
        }

        body.dark-mode {
            background-color: #121212 !important;
            color: #f1f1f1 !important;
            transition: background-color 0.3s ease,
                        color 0.3s ease;
        }

        body.dark-mode section,
        body.dark-mode .project-card,
        body.dark-mode .skill-card {
            background-color: #1e1e1e;
            color: #f1f1f1;
        }

        body.dark-mode p,
        body.dark-mode h1,
        body.dark-mode h2,
        body.dark-mode h3 {
            color: inherit;
        }

        @media (prefers-reduced-motion: reduce) {
            .reveal {
                transition: none;
                transform: none;
            }

            html {
                scroll-behavior: auto;
            }
        }

    `;

    document.head.appendChild(animationStyle);


    console.log("All Portfolio Interactive Features Initialized!");

});