function toggleMenu() {

    document.querySelector(".nav-links")
        .classList.toggle("show");

    document.querySelector(".nav-right")
        .classList.toggle("show");

    const menuButton = document.querySelector("#line-btn");
    menuButton.setAttribute(
        "aria-expanded",
        menuButton.getAttribute("aria-expanded") === "true" ? "false" : "true"
    );
}

document.querySelector("#line-btn").addEventListener("click", toggleMenu);


let visits = localStorage.getItem("visitorCount");

if (visits === null) {
    visits = 1;
} else {
    visits = Number(visits) + 1;
}

localStorage.setItem("visitorCount", visits);

document.getElementById("visitorCount").textContent = visits;