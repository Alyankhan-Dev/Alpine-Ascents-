
document.addEventListener("DOMContentLoaded", function () {

    //  hamburger MENU made by Alyan

    const menuButton = document.querySelector("#line-btn");
    const navLinks = document.querySelector(".nav-links");
    const navRight = document.querySelector(".nav-right");

    if (menuButton && navLinks && navRight) {

        menuButton.addEventListener("click", function () {

            const isOpen = navLinks.classList.contains("show");

            navLinks.classList.toggle("show", !isOpen);
            navRight.classList.toggle("show", !isOpen);

            menuButton.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );
        });

        // Close menu after clicking a link

        document.querySelectorAll(".nav-links a, .nav-right a")
            .forEach(function (link) {

                link.addEventListener("click", function () {

                    navLinks.classList.remove("show");
                    navRight.classList.remove("show");

                    menuButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                });
            });
    }


    //  contact form made by Alyan

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Your message has been submitted successfully!");

            contactForm.reset();

        });
    }


    //  local browser visitor counter made by Alyan

    const visitorElement = document.getElementById("visitorCount");

    if (visitorElement) {

        let visits =
            Number(localStorage.getItem("visitorCount")) || 0;

        visits++;

        localStorage.setItem("visitorCount", visits);

        visitorElement.textContent = visits;
    }

});
