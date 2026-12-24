
document.addEventListener("DOMContentLoaded", function () {

    // HAMBURGER MENU
    const menuButton = document.querySelector("#line-btn");
    const navLinks = document.querySelector(".nav-links");
    const navRight = document.querySelector(".nav-right");

    if (menuButton && navLinks && navRight) {

        menuButton.addEventListener("click", function () {

            const isOpen = navLinks.classList.contains("show");

            navLinks.classList.toggle("show", !isOpen);
            navRight.classList.toggle("show", !isOpen);

            menuButton.setAttribute("aria-expanded", String(!isOpen));
        });

        // Close menu after clicking a link
        document.querySelectorAll(".nav-links a, .nav-right a")
            .forEach(function (link) {

                link.addEventListener("click", function () {
                    navLinks.classList.remove("show");
                    navRight.classList.remove("show");

                    menuButton.setAttribute("aria-expanded", "false");
                });

            });
    }

    // LOCAL BROWSER VISITOR COUNTER
    const visitorElement = document.getElementById("visitorCount");

    if (visitorElement) {

        let visits = Number(localStorage.getItem("visitorCount")) || 0;

        visits++;

        localStorage.setItem("visitorCount", visits);

        visitorElement.textContent = visits;
    }

});
