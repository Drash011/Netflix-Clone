document.addEventListener("DOMContentLoaded", () => {

    // FAQ ACCORDION
    const faqs = document.querySelectorAll(".faq-content");

    faqs.forEach((faq) => {
        faq.addEventListener("click", () => {

            faqs.forEach((item) => {
                if (item !== faq) {
                    item.classList.remove("active");
                    item.style.background = "#292929";
                    item.querySelector("span").textContent = "+";
                }
            });

            faq.classList.toggle("active");

            if (faq.classList.contains("active")) {
                faq.style.background = "#414141";
                faq.querySelector("span").textContent = "×";
            } else {
                faq.style.background = "#292929";
                faq.querySelector("span").textContent = "+";
            }
        });
    });

    // EMAIL VALIDATION
    const startButtons = document.querySelectorAll(".btn-start");

    startButtons.forEach((btn) => {
        btn.addEventListener("click", () => {

            const input = btn.parentElement.querySelector("input");

            if (!input) return;

            const email = input.value.trim();

            const emailRegex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (email === "") {
                alert("Please enter your email address.");
                return;
            }

            if (!emailRegex.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            alert("Welcome to Netflix!");

            input.value = "";
        });
    });

    // MOBILE MENU TOGGLE
    const menuBtn = document.querySelector(".icon1");
    const nav = document.querySelector("nav");

    if (menuBtn && nav) {

        menuBtn.addEventListener("click", () => {
            nav.classList.toggle("active");

            if (nav.classList.contains("active")) {
                menuBtn.classList.remove("ri-menu-line");
                menuBtn.classList.add("ri-close-line");
            } else {
                menuBtn.classList.remove("ri-close-line");
                menuBtn.classList.add("ri-menu-line");
            }
        });

    }

    // HEADER SCROLL EFFECT
    const navbar = document.querySelector(".nav-bar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            navbar.style.background = "#000";
            navbar.style.boxShadow =
                "0 2px 20px rgba(0,0,0,0.8)";
        } else {
            navbar.style.background = "transparent";
            navbar.style.boxShadow = "none";
        }

    });

    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".trending, .about, .faqs, .footer"
    );

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform =
                        "translateY(0)";
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element) => {

        element.style.opacity = "0";
        element.style.transform =
            "translateY(60px)";
        element.style.transition =
            "all 0.8s ease";

        observer.observe(element);

    });

    // TRENDING CARD HOVER EFFECT
    const cards = document.querySelectorAll(".card");

    cards.forEach((card) => {

        card.addEventListener("mouseenter", () => {

            card.style.transition =
                "all 0.3s ease";

            card.style.zIndex = "10";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

        });

        card.addEventListener("mousemove", (e) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateY =
                ((x / rect.width) - 0.5) * 12;

            const rotateX =
                ((y / rect.height) - 0.5) * -12;

            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 scale(1.05)`;

        });

    });

    // HERO TITLE TYPING EFFECT
    const heroTitle =
        document.querySelector(".hero-content h1");

    if (heroTitle) {

        const originalText =
            "Unlimited movies, TV shows and more";

        heroTitle.textContent = "";

        let index = 0;

        function typeText() {

            if (index < originalText.length) {

                heroTitle.textContent +=
                    originalText.charAt(index);

                index++;

                setTimeout(typeText, 60);
            }
        }

        typeText();
    }

    // AUTO TRENDING SLIDER
    const trendRow =
        document.querySelector(".trend-row");

    if (trendRow) {

        let position = 0;

        setInterval(() => {

            position += 260;

            if (
                position >
                trendRow.scrollWidth
            ) {
                position = 0;
            }

            trendRow.scrollTo({
                left: position,
                behavior: "smooth"
            });

        }, 3500);

    }

    // PARALLAX LOGO EFFECT
    const logo =
        document.querySelector(".logo");

    window.addEventListener("scroll", () => {

        const scrollValue =
            window.scrollY * 0.1;

        logo.style.transform =
            `translateY(${scrollValue}px)`;

    });

    // BUTTON RIPPLE EFFECT
    document
        .querySelectorAll(".btn-start, .sign-btn")
        .forEach((button) => {

            button.addEventListener("click", function (e) {

                const circle =
                    document.createElement("span");

                const diameter =
                    Math.max(
                        this.clientWidth,
                        this.clientHeight
                    );

                const radius =
                    diameter / 2;

                circle.style.width =
                    circle.style.height =
                    `${diameter}px`;

                circle.style.left =
                    `${e.clientX -
                    this.offsetLeft -
                    radius}px`;

                circle.style.top =
                    `${e.clientY -
                    this.offsetTop -
                    radius}px`;

                circle.classList.add("ripple");

                const ripple =
                    this.querySelector(".ripple");

                if (ripple) {
                    ripple.remove();
                }

                this.appendChild(circle);

            });

        });

});

