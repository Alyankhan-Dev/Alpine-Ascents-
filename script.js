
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

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. HAMBURGER MENU
    // =================================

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


    // =================================
    // 2. VISITOR COUNTER
    // =================================

    const visitorElement = document.getElementById("visitorCount");

    if (visitorElement) {

        let visits =
            Number(localStorage.getItem("visitorCount")) || 0;

        visits++;

        localStorage.setItem("visitorCount", visits);

        visitorElement.textContent = visits;
    }


    // =================================
    // 3. LOAD JSON DATA
    // =================================

    fetch("./Data/data.json")

        .then(function (response) {

            if (!response.ok) {
                throw new Error("JSON file could not be loaded");
            }

            return response.json();
        })

        .then(function (data) {

            console.log("Alpine Ascents JSON Loaded", data);

            // Safe HTML text
            function safe(value) {
                return String(value ?? "").replace(
                    /[&<>"']/g,
                    function (char) {
                        return {
                            "&": "&amp;",
                            "<": "&lt;",
                            ">": "&gt;",
                            '"': "&quot;",
                            "'": "&#39;"
                        }[char];
                    }
                );
            }

            // Render cards
            function render(selector, items, template) {

                const container = document.querySelector(selector);

                if (!container || !Array.isArray(items)) return;

                container.innerHTML = items.map(template).join("");
            }


            // =================================
            // 4. HERO AND ABOUT
            // =================================

            const hero = document.querySelector(".hero-content");

            if (hero) {

                const small = hero.querySelector("small");
                const paragraph = hero.querySelector("p");

                if (small) {
                    small.textContent = data.website.heroSubtitle;
                }

                if (paragraph) {
                    paragraph.textContent = data.website.heroDescription;
                }
            }

            const aboutImage = document.querySelector(".about-img img");

            if (aboutImage) {
                aboutImage.src = data.website.aboutImage;
            }

            const aboutTag = document.querySelector(".about-text .tag");

            if (aboutTag) {
                aboutTag.textContent = data.website.aboutTag;
            }

            const aboutParagraphs =
                document.querySelectorAll(".about-text p");

            if (Array.isArray(data.website.aboutDescription)) {

                aboutParagraphs.forEach(function (paragraph, index) {

                    if (data.website.aboutDescription[index]) {
                        paragraph.textContent =
                            data.website.aboutDescription[index];
                    }

                });
            }


            // =================================
            // 5. STATISTICS
            // =================================

            render(".stats-container", data.statistics, function (item) {

                return `
                    <div class="stat">
                        <h2>${safe(item.number)}</h2>
                        <p>${safe(item.label)}</p>
                    </div>
                `;
            });


            // =================================
            // 6. EXPEDITIONS
            // =================================

            render(".expedition-grid", data.expeditions, function (item) {

                return `
                    <div class="expedition-card">

                        <div class="expedition-image">
                            <img src="${safe(item.image)}"
                                 alt="${safe(item.name)}">
                        </div>

                        <div class="card-content">

                            <span class="location">
                                ${safe(item.location)}
                            </span>

                            <h3>${safe(item.name)}</h3>

                            <p>${safe(item.description)}</p>

                            <div class="expedition-info">
                                <span>⛰ ${safe(item.height)}</span>
                                <span>◷ ${safe(item.duration)}</span>
                            </div>

                            <a href="#contact" class="expedition-btn">
                                Explore Expedition <span>→</span>
                            </a>

                        </div>
                    </div>
                `;
            });


            // =================================
            // 7. MOUNTAIN RECORDS
            // =================================

            render(".records-stats", data.records.statistics, function (item) {

                return `
                    <div class="records-stat">
                        <h3>${safe(item.number)}</h3>
                        <p>${safe(item.label)}</p>
                    </div>
                `;
            });

            render(".records-history", data.records.peaks, function (item, index) {

                return `
                    <div class="history-row">
                        <span>${String(index + 1).padStart(2, "0")}</span>
                        <h4>${safe(item.name)}</h4>
                        <p>${safe(item.location)}</p>
                        <strong>${safe(item.height)}</strong>
                    </div>
                `;
            });


            // =================================
            // 8. GUIDELINES
            // =================================

            render(".guidelines-grid", data.guidelines, function (item, index) {

                return `
                    <div class="guideline-card">

                        <span class="guideline-number">
                            ${String(index + 1).padStart(2, "0")}
                        </span>

                        <h3>${safe(item.title)}</h3>

                        <p>${safe(item.description)}</p>

                    </div>
                `;
            });


            // =================================
            // 9. GALLERY
            // =================================

            render(".gallery-grid", data.gallery, function (item) {

                return `
                    <div class="gallery-card">

                        <img src="${safe(item.image)}"
                             alt="${safe(item.title)}">

                        <div class="gallery-info">

                            <h3>${safe(item.title)}</h3>

                            <p>${safe(item.location)}</p>

                        </div>

                    </div>
                `;
            });


            // =================================
            // 10. TYPES AND STYLES
            // =================================

            render("#types .extra-grid", data.types, function (item) {

                return `
                    <div class="extra-card">

                        <img src="${safe(item.image)}"
                             alt="${safe(item.name)}">

                        <div class="extra-info">

                            <h3>${safe(item.name)}</h3>

                            <p>${safe(item.description)}</p>

                        </div>

                    </div>
                `;
            });


            // =================================
            // 11. TECHNIQUES
            // =================================

            render(".techniques-grid", data.techniques, function (item, index) {

                return `
                    <div class="technique-card">

                        <span>${String(index + 1).padStart(2, "0")}</span>

                        <h3>${safe(item.name)}</h3>

                        <p>${safe(item.description)}</p>

                    </div>
                `;
            });


            // =================================
            // 12. SHELTERING
            // =================================

            render(".sheltering-grid", data.sheltering, function (item) {

                return `
                    <div class="shelter-card">

                        <img src="${safe(item.image)}"
                             alt="${safe(item.name)}">

                        <div class="extra-info">

                            <h3>${safe(item.name)}</h3>

                            <p>${safe(item.description)}</p>

                        </div>

                    </div>
                `;
            });


            // =================================
            // 13. HAZARDS
            // =================================

            render(".hazards-grid", data.hazards, function (item, index) {

                return `
                    <div class="hazard-card">

                        <span>${String(index + 1).padStart(2, "0")}</span>

                        <h3>${safe(item.name)}</h3>

                        <p>${safe(item.description)}</p>

                    </div>
                `;
            });


            // =================================
            // 14. ORGANIZATIONS
            // =================================

            render(".organizations-grid", data.organizations, function (item) {

                return `
                    <div class="organization-card">

                        <h3>${safe(item.name)}</h3>

                        <p>${safe(item.description)}</p>

                        <span>${safe(item.location)}</span>

                    </div>
                `;
            });


            // =================================
            // 15. VIDEOS
            // =================================

            render(".videos-grid", data.videos, function (item) {

                const videoId = safe(item.youtubeId);

                return `
                    <a href="https://www.youtube.com/watch?v=${videoId}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="video-card">

                        <div class="video-thumbnail">

                            <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg"
                                 alt="${safe(item.title)}">

                            <span class="play-icon">▶</span>

                        </div>

                        <div class="video-content">

                            <h3>${safe(item.title)}</h3>

                            <p>${safe(item.description)}</p>

                        </div>

                    </a>
                `;
            });


            // =================================
            // 16. LATEST DEVELOPMENTS
            // =================================

            render(".developments-grid", data.developments, function (item) {

                return `
                    <div class="development-card">

                        <img src="${safe(item.image)}"
                             alt="${safe(item.title)}">

                        <div class="development-info">

                            <span>${safe(item.category)}</span>

                            <h3>${safe(item.title)}</h3>

                            <p>${safe(item.description)}</p>

                        </div>

                    </div>
                `;
            });


            // =================================
            // 17. SUCCESS STORIES
            // =================================

            render(".success-grid", data.successStories, function (item) {

                return `
                    <div class="success-card">

                        <div class="success-image">

                            <img src="${safe(item.image)}"
                                 alt="${safe(item.name)}">

                        </div>

                        <div class="success-content">

                            <span class="success-year">
                                ${safe(item.year)} • ${safe(item.location)}
                            </span>

                            <h3>${safe(item.name)}</h3>

                            <p>${safe(item.description)}</p>

                            <a href="#contact" class="success-btn">
                                Learn More →
                            </a>

                        </div>

                    </div>
                `;
            });


            // =================================
            // 18. MOUNTAIN GUARDIANS
            // =================================

            render(".guardians-grid", data.guardians, function (item, index) {

                return `
                    <div class="guardian-item">

                        <span>${String(index + 1).padStart(2, "0")}</span>

                        <h3>${safe(item.name)}</h3>

                        <p>${safe(item.description)}</p>

                    </div>
                `;
            });


            // =================================
            // 19. HISTORY
            // =================================

            const historyImage =
                document.querySelector(".history-image img");

            if (historyImage) {
                historyImage.src = data.history.image;
            }

            const historyParagraphs =
                document.querySelectorAll(".history-text p");

            historyParagraphs.forEach(function (paragraph, index) {

                if (data.history.description[index]) {
                    paragraph.textContent =
                        data.history.description[index];
                }

            });

            render(".history-timeline", data.history.timeline, function (item) {

                return `
                    <div class="timeline-card">

                        <span>${safe(item.year)}</span>

                        <h3>${safe(item.title)}</h3>

                        <p>${safe(item.description)}</p>

                    </div>
                `;
            });


            // =================================
            // 20. GUIDES
            // =================================

            render(".guides-grid", data.guides, function (item) {

                return `
                    <div class="guide-card">

                        <img src="${safe(item.image)}"
                             alt="${safe(item.name)}">

                        <div class="guide-info">

                            <h3>${safe(item.name)}</h3>

                            <span>${safe(item.role)}</span>

                            <p>${safe(item.description)}</p>

                        </div>

                    </div>
                `;
            });


            // =================================
            // 21. LAST DEPARTURE
            // =================================

            const departure = data.departure;

            const departureImage =
                document.querySelector(".departure-image img");

            if (departureImage) {
                departureImage.src = departure.image;
            }

            const departureLabel =
                document.querySelector(".departure-label");

            if (departureLabel) {
                departureLabel.textContent = departure.label;
            }

            const departureTitle =
                document.querySelector(".departure-info h3");

            if (departureTitle) {
                departureTitle.textContent = departure.title;
            }

            const departureParagraph =
                document.querySelector(".departure-info > p");

            if (departureParagraph) {
                departureParagraph.textContent = departure.description;
            }

            const departureDetails =
                document.querySelectorAll(".departure-details h4");

            if (departureDetails[0]) {
                departureDetails[0].textContent = departure.destination;
            }

            if (departureDetails[1]) {
                departureDetails[1].textContent = departure.date;
            }

            if (departureDetails[2]) {
                departureDetails[2].textContent = departure.status;
            }


            // =================================
            // 22. FOOTER
            // =================================

            const footerDescription =
                document.querySelector(".footer-about p");

            if (footerDescription) {
                footerDescription.textContent = data.footer.description;
            }

            const footerBottom =
                document.querySelector(".footer-bottom p");

            if (footerBottom) {
                footerBottom.textContent = data.footer.copyright;
            }

            const footerContact =
                document.querySelector(".footer-contact");

            if (footerContact) {

                const paragraphs =
                    footerContact.querySelectorAll("p");

                if (paragraphs[0]) {
                    paragraphs[0].textContent =
                        "Email: " + data.footer.email;
                }

                if (paragraphs[1]) {
                    paragraphs[1].textContent =
                        "Location: " + data.footer.location;
                }
            }


            console.log("All Alpine Ascents sections loaded successfully.");

        })

        .catch(function (error) {

            console.error("JSON Loading Error:", error);

        });

});
