
// (() => {

//     // Mobile navigation
//     const menuButton = document.querySelector(".menu-toggle");
//     const navLinks = document.querySelector(".nav-links");

//     if (menuButton && navLinks) {

//         menuButton.addEventListener("click", () => {

//             const isOpen = navLinks.classList.toggle("open");

//             menuButton.setAttribute(
//                 "aria-expanded",
//                 String(isOpen)
//             );

//             menuButton.setAttribute(
//                 "aria-label",
//                 isOpen ? "Close navigation" : "Open navigation"
//             );

//         });


//         // Close navigation after selecting a section
//         navLinks.querySelectorAll("a").forEach(link => {

//             link.addEventListener("click", () => {

//                 navLinks.classList.remove("open");

//                 menuButton.setAttribute(
//                     "aria-expanded",
//                     "false"
//                 );

//                 menuButton.setAttribute(
//                     "aria-label",
//                     "Open navigation"
//                 );

//             });

//         });

//     }


//     // Scroll reveal animations
//     const revealItems = document.querySelectorAll(".reveal");

//     if ("IntersectionObserver" in window) {

//         const observer = new IntersectionObserver(
//             (entries, currentObserver) => {

//                 entries.forEach(entry => {

//                     if (entry.isIntersecting) {

//                         entry.target.classList.add("visible");

//                         currentObserver.unobserve(entry.target);

//                     }

//                 });

//             },
//             {
//                 threshold: 0.12
//             }
//         );


//         revealItems.forEach(item => {
//             observer.observe(item);
//         });

//     } else {

//         revealItems.forEach(item => {
//             item.classList.add("visible");
//         });

//     }


//     // Automatic copyright year
//     const year = document.getElementById("year");

//     if (year) {
//         year.textContent = new Date().getFullYear();
//     }


//     // Contact form
//     const contactForm = document.getElementById("contact-form");

//     if (contactForm) {

//         contactForm.addEventListener("submit", event => {

//             event.preventDefault();

//             if (!contactForm.reportValidity()) {
//                 return;
//             }

//             const formData = new FormData(contactForm);

//             const name = String(formData.get("name") || "").trim();
//             const email = String(formData.get("email") || "").trim();
//             const subject = String(formData.get("subject") || "").trim();
//             const message = String(formData.get("message") || "").trim();


//             const emailBody = `
// Name: ${name}
// Email: ${email}

// Message:
// ${message}
//             `;


//             const mailtoLink =
//                 `mailto:jawadquayyum260@gmail.com` +
//                 `?subject=${encodeURIComponent(subject)}` +
//                 `&body=${encodeURIComponent(emailBody)}`;


//             const status = document.getElementById("form-status");

//             if (status) {
//                 status.textContent =
//                     "Opening your email application...";
//             }

//             window.location.href = mailtoLink;

//         });

//     }

// })();



(() => {
    "use strict";

    // =========================================
    // MOBILE NAVIGATION
    // =========================================

    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        };

        const toggleMenu = () => {
            const isOpen = navLinks.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        };

        menuButton.addEventListener("click", toggleMenu);

        // Close menu after selecting a navigation link.
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // Close menu when pressing Escape.
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // Close menu when clicking outside the navigation.
        document.addEventListener("click", event => {
            if (
                navLinks.classList.contains("open") &&
                !navLinks.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                closeMenu();
            }
        });

        // Reset navigation when switching to desktop layout.
        window.addEventListener("resize", () => {
            if (window.innerWidth > 720) {
                closeMenu();
            }
        });
    }


    // =========================================
    // SCROLL REVEAL ANIMATIONS
    // =========================================

    const revealItems = document.querySelectorAll(".reveal");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        "IntersectionObserver" in window &&
        !prefersReducedMotion
    ) {
        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        currentObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1
            }
        );

        revealItems.forEach(item => {
            observer.observe(item);
        });
    } else {
        revealItems.forEach(item => {
            item.classList.add("visible");
        });
    }


    // =========================================
    // AUTOMATIC COPYRIGHT YEAR
    // =========================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =========================================
    // CONTACT FORM
    // =========================================

    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            // Validate all required fields.
            if (!contactForm.reportValidity()) {
                return;
            }

            const formData = new FormData(contactForm);

            const name = String(formData.get("name") || "").trim();
            const email = String(formData.get("email") || "").trim();
            const subject = String(formData.get("subject") || "").trim();
            const message = String(formData.get("message") || "").trim();

            const emailBody = [
                `Name: ${name}`,
                `Email: ${email}`,
                "",
                "Message:",
                message
            ].join("\n");

            const recipient = "jawadquayyum260@gmail.com";

            const mailtoLink =
                `mailto:${recipient}` +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(emailBody)}`;

            if (formStatus) {
                formStatus.textContent =
                    "Opening your email application...";
            }

            // Open the visitor's default email application.
            window.location.href = mailtoLink;
        });
    }

})();
