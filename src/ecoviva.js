document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );
    const animatedElements = document.querySelectorAll(
        ".case-section, .eco30-section, .case-closing"
    );

    if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
        document.documentElement.classList.add("eco-reveal-ready");

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        animatedElements.forEach((element) => {
            element.classList.add("reveal");
            observer.observe(element);
        });
    }

    const heroVisual = document.querySelector(".hero-visual");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (heroVisual && !prefersReducedMotion.matches && finePointer.matches) {
        heroVisual.addEventListener(
            "mousemove",
            (event) => {
                const rect =
                    heroVisual.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                const moveX =
                    (x / rect.width - 0.5) * 12;

                const moveY =
                    (y / rect.height - 0.5) * 12;

                heroVisual.style.transform =
                    `translate(${moveX}px, ${moveY}px)`;
            }
        );

        heroVisual.addEventListener(
            "mouseleave",
            () => {
                heroVisual.style.transform =
                    "translate(0, 0)";
            }
        );
    }


});