
/* ==========================================
   PAULA ALCALDE®
   EDITORIAL & EXPERIMENTAL PORTFOLIO
   MAIN JAVASCRIPT
========================================== */

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       01. SCROLL REVEAL ANIMATIONS
    ====================================== */

    const revealElements = document.querySelectorAll(".reveal");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    } else {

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
                threshold: 0.08,
                rootMargin: "0px 0px 40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }



    /* ======================================
       02. MOBILE NAVIGATION
    ====================================== */

    const menuButton = document.querySelector(".menu-button");
    const siteNav = document.querySelector(".site-nav");

    if (menuButton && siteNav) {

        const closeMenu = () => {

            siteNav.classList.remove("is-open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.textContent = "MENU";

            document.body.classList.remove("menu-open");

        };

        menuButton.addEventListener("click", () => {

            const isOpen = siteNav.classList.toggle("is-open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.textContent = isOpen ? "CLOSE" : "MENU";

            document.body.classList.toggle(
                "menu-open",
                isOpen
            );

        });


        /* CLOSE MENU WHEN CLICKING A LINK */

        siteNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        /* CLOSE MENU WITH ESCAPE */

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        /* RESET MENU WHEN RETURNING TO DESKTOP */

        const desktopQuery = window.matchMedia(
            "(min-width: 768px)"
        );

        const handleDesktopChange = event => {

            if (event.matches) {
                closeMenu();
            }

        };

        desktopQuery.addEventListener(
            "change",
            handleDesktopChange
        );

    }




    /* ======================================
       04. BACK TO TOP
    ====================================== */

    const backToTopLinks = document.querySelectorAll(
        'a[href="#"]'
    );

    backToTopLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "instant" : "smooth"
            });

        });

    });



    /* ======================================
       05. SUBTLE IMAGE HOVER
    ====================================== */

    const projectImages = document.querySelectorAll(
        ".project-media, .room-card-image"
    );

    if (!reducedMotion) {

        projectImages.forEach(container => {

            const image = container.querySelector("img");

            if (!image) return;

            container.addEventListener("mouseenter", () => {

                image.style.transform = "scale(1.035)";

            });

            container.addEventListener("mouseleave", () => {

                image.style.transform = "";

            });

        });

    }



    /* ======================================
       06. PAGE TRANSITIONS
    ====================================== */

    if (!reducedMotion) {

        document.body.classList.add("page-ready");

        const internalLinks = document.querySelectorAll(
            'a[href$=".html"]'
        );

        internalLinks.forEach(link => {

            link.addEventListener("click", event => {

                if (
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey ||
                    event.button !== 0 ||
                    link.target === "_blank"
                ) {
                    return;
                }

                const destination = link.getAttribute("href");

                if (!destination) return;

                event.preventDefault();

                document.body.classList.add("page-leaving");

                setTimeout(() => {

                    window.location.href = destination;

                }, 350);

            });

        });

    }



    /* ======================================
       07. RESTORE PAGE WHEN USING BACK BUTTON
    ====================================== */

    window.addEventListener("pageshow", () => {

        document.body.classList.remove("page-leaving");

    });

});



/* ======================================
   HERO VIDEO CONTROLS
====================================== */

const heroVideo = document.querySelector(".hero-video");
const videoToggle = document.querySelector(".video-toggle");

if (heroVideo && videoToggle) {

    const updateVideoButton = () => {

        const paused = heroVideo.paused;

        videoToggle.textContent = paused
            ? "PLAY ◌"
            : "PAUSE ◌";

        videoToggle.setAttribute(
            "aria-pressed",
            String(paused)
        );

        videoToggle.setAttribute(
            "aria-label",
            paused
                ? "Play background video"
                : "Pause background video"
        );

    };

    videoToggle.addEventListener("click", async () => {

        if (heroVideo.paused) {

            try {
                await heroVideo.play();
            } catch (error) {
                console.log("Video playback unavailable.");
            }

        } else {
            heroVideo.pause();
        }

        updateVideoButton();

    });

    heroVideo.addEventListener("play", updateVideoButton);
    heroVideo.addEventListener("pause", updateVideoButton);

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        heroVideo.pause();
    }

    updateVideoButton();
}


/* ==========================================
   ROOMS — CATEGORY FILTERS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(
        ".rooms-filters button"
    );

    const collections = document.querySelectorAll(
        ".rooms-collection"
    );

    if (!buttons.length || !collections.length) return;

    function filterCollections(category) {

        // ACTIVE BUTTON

        buttons.forEach(button => {

            const isActive = button.dataset.filter === category;

            button.classList.toggle("active", isActive);

            button.setAttribute("aria-pressed", String(isActive));

        });

        // PAUSE VIDEOS

        document.querySelectorAll(".film-video video").forEach(video => {
            video.pause();
        });

        // SHOW SELECTED CATEGORY

        collections.forEach(collection => {

            const matches =
                category === "all" ||
                collection.dataset.category === category;

            collection.hidden = !matches;

        });

    }

    // BUTTON CLICK

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            filterCollections(button.dataset.filter);

        });

    });

    // INITIAL CATEGORY

    filterCollections("collage");

});

document.addEventListener("DOMContentLoaded", () => {
    const detail = document.querySelector("#room-detail");
    const roomsHeader = document.querySelector(".rooms-header");
    const collections = document.querySelector(".rooms-collections");

    if (!detail || !roomsHeader || !collections) return;

    const backButton = detail.querySelector(".room-detail-back");
    const detailMedia = detail.querySelector(".room-detail-media");
    const detailTitle = detail.querySelector("#room-detail-title");
    const detailMeta = detail.querySelector(".room-detail-meta");
    const detailDescription = detail.querySelector(".room-detail-description");

    let previousButton;
    let previousScroll = 0;

    function openProject(card, media, button) {
        const info = card.querySelector(".collection-info");

        previousButton = button;
        previousScroll = window.scrollY;

        collections.querySelectorAll("video").forEach(video => video.pause());

        detailTitle.textContent = info.querySelector("h3").textContent.trim();
        detailMeta.textContent = info.querySelector("span")?.textContent.trim() ?? "";
        detailDescription.textContent =
            card.dataset.description || info.querySelector("p")?.textContent.trim() || "";

        const largeMedia = media.cloneNode(true);

        if (largeMedia instanceof HTMLVideoElement) {
            largeMedia.controls = true;
            largeMedia.autoplay = false;
        } else {
            largeMedia.loading = "eager";
        }

        detailMedia.replaceChildren(largeMedia);

        roomsHeader.hidden = true;
        collections.hidden = true;
        detail.hidden = false;

        detailTitle.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "instant" });
    }

    backButton.addEventListener("click", () => {
        detailMedia.querySelector("video")?.pause();
        detailMedia.replaceChildren();
        detail.hidden = true;

        roomsHeader.hidden = false;
        collections.hidden = false;

        previousButton?.focus({ preventScroll: true });
        window.scrollTo({ top: previousScroll, behavior: "instant" });
    });

    const cards = collections.querySelectorAll(
        ".collection-project, .photo-series-item"
    );

    cards.forEach(card => {
        const title = card.querySelector(".collection-info h3")?.textContent.trim();
        const media = card.querySelector("video, img");

        if (!title || !media) return;

        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-controls", "room-detail");
        button.setAttribute("aria-label", "View project: " + title);

        if (media instanceof HTMLVideoElement) {
            button.className = "room-film-link";
            button.textContent = "View film ↗";
            card.append(button);
        } else {
            button.className = "room-project-image";
            media.before(button);
            button.append(media);
        }

        button.addEventListener("click", () => openProject(card, media, button));
    });
});






document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.querySelector(".selected-carousel");
    if (!carousel) return;

    const track = carousel.querySelector(".selected-carousel-track");
    const previous = carousel.querySelector(".carousel-prev");
    const next = carousel.querySelector(".carousel-next");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateButtons() {
        const maxScroll = track.scrollWidth - track.clientWidth;
        previous.disabled = track.scrollLeft <= 1;
        next.disabled = track.scrollLeft >= maxScroll - 1;
    }

    function moveSlide(direction) {
        const current = Math.round(track.scrollLeft / track.clientWidth);

        track.scrollTo({
            left: (current + direction) * track.clientWidth,
            behavior: reducedMotion.matches ? "instant" : "smooth"
        });
    }

    previous.addEventListener("click", () => moveSlide(-1));
    next.addEventListener("click", () => moveSlide(1));
    track.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    updateButtons();
});