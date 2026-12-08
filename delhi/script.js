/* ==========================================================================
   DELHI VINTAGE CO — VANILLA JAVASCRIPT
   No frameworks, no build step, no async/await. Ready for GitHub Pages.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    setupMobileMenu();
    setupStickyHeader();
    setupScrollReveal();
    setupArchiveShowcase();
    setupCarouselButtons();
    setupStyleRecommender();
    setupFaqAccordion();
    setupAppointmentForm();
    setupImageFallbacks();
});

/* 1. Mobile Navigation Drawer Toggle */
function setupMobileMenu() {
    var menuButton = document.getElementById("menu-toggle");
    var mobileDrawer = document.getElementById("mobile-drawer");

    if (!menuButton || !mobileDrawer) {
        return;
    }

    menuButton.addEventListener("click", function () {
        var isOpen = mobileDrawer.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
        menuButton.textContent = isOpen ? "Close" : "Menu";
    });
}

/* 2. Sticky Header Visual State on Scroll */
function setupStickyHeader() {
    var header = document.getElementById("site-header");

    if (!header) {
        return;
    }

    function updateHeaderState() {
        if (window.scrollY > 24) {
            header.classList.add("is-scrolled");
        } else {
            header.classList.remove("is-scrolled");
        }
    }

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
}

/* 3. Gentle Fade-In Reveal on Scroll */
function setupScrollReveal() {
    var items = document.querySelectorAll(".reveal-on-scroll");

    if (!items.length) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        for (var i = 0; i < items.length; i++) {
            items[i].classList.add("is-visible");
        }
        return;
    }

    var observer = new IntersectionObserver(
        function (entries) {
            for (var i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting) {
                    entries[i].target.classList.add("is-visible");
                    observer.unobserve(entries[i].target);
                }
            }
        },
        { threshold: 0.12 }
    );

    for (var j = 0; j < items.length; j++) {
        observer.observe(items[j]);
    }
}

/* 4. Color-Swapping Archive Showcase (Home Page) */
function setupArchiveShowcase() {
    var section = document.getElementById("zones-showcase");
    var tabs = document.querySelectorAll(".zone-tab");
    var imageEl = document.getElementById("zone-display-img");
    var tagEl = document.getElementById("zone-display-tag");
    var titleEl = document.getElementById("zone-display-title");
    var descEl = document.getElementById("zone-display-desc");
    var specsEl = document.getElementById("zone-display-specs");
    var ctaEl = document.getElementById("zone-display-cta");

    if (!section || !tabs.length || !titleEl) {
        return;
    }

    var archiveData = {
        outerwear: {
            theme: "parchment",
            tag: "01 // ARCHIVE RACK ONE",
            title: "90s Leather & Workwear",
            desc: "Hand-picked vintage leather bombers, heavyweight chore jackets, and broken-in denim sourced in single-piece quantities.",
            specs: ["1-of-1 Pieces", "90s Silhouettes", "Inspected & Steamed", "Try-On In Store"],
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80",
            alt: "Vintage leather and denim jackets hanging on a boutique rack",
            link: "collections.html#outerwear"
        },
        silks: {
            theme: "terracotta",
            tag: "02 // ARCHIVE RACK TWO",
            title: "Heritage Silks & Prints",
            desc: "Flowing retro blouses, patterned button-downs, and heirloom-inspired textiles curated for effortless layering.",
            specs: ["Pure & Blended Silks", "Retro Prints", "Gender-Neutral Cuts", "Weekly Restocks"],
            image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1200&q=80",
            alt: "Curated vintage garments and patterned shirts in a studio",
            link: "collections.html#silks"
        },
        denim: {
            theme: "sage",
            tag: "03 // ARCHIVE RACK THREE",
            title: "Selvedge & Reworked Denim",
            desc: "High-rise straight-leg jeans, vintage Levi's, and upcycled patchwork pieces tailored for everyday wear.",
            specs: ["Heavyweight Cotton", "Measured Waist/Inseam", "Upcycled Editions", "In-Store Alterations"],
            image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=80",
            alt: "Folded vintage denim jeans and workwear trousers",
            link: "collections.html#denim"
        },
        accessories: {
            theme: "ochre",
            tag: "04 // ARCHIVE RACK FOUR",
            title: "Eyewear, Belts & Objects",
            desc: "Deadstock acetate frames, brass-buckle leather belts, silk scarves, and collectible analog pieces.",
            specs: ["Deadstock Frames", "Genuine Leather", "Silk Scarves", "Curated Gifts"],
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80",
            alt: "Vintage sunglasses and curated studio accessories",
            link: "collections.html#accessories"
        }
    };

    function activateRack(key) {
        var data = archiveData[key];
        if (!data) {
            return;
        }

        section.setAttribute("data-zone-theme", data.theme);
        tagEl.textContent = data.tag;
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        imageEl.src = data.image;
        imageEl.alt = data.alt;
        ctaEl.href = data.link;

        specsEl.innerHTML = "";
        for (var i = 0; i < data.specs.length; i++) {
            var li = document.createElement("li");
            li.className = "pill-tag";
            li.textContent = data.specs[i];
            specsEl.appendChild(li);
        }

        for (var j = 0; j < tabs.length; j++) {
            var isMatch = tabs[j].getAttribute("data-zone") === key;
            tabs[j].classList.toggle("is-active", isMatch);
            tabs[j].setAttribute("aria-pressed", isMatch ? "true" : "false");
        }
    }

    for (var i = 0; i < tabs.length; i++) {
        tabs[i].addEventListener("click", function () {
            activateRack(this.getAttribute("data-zone"));
        });
    }
}

/* 5. Horizontal Card Carousel Prev / Next Controls */
function setupCarouselButtons() {
    var track = document.getElementById("carousel-track");
    var prevBtn = document.getElementById("carousel-prev");
    var nextBtn = document.getElementById("carousel-next");

    if (!track || !prevBtn || !nextBtn) {
        return;
    }

    prevBtn.addEventListener("click", function () {
        track.scrollBy({ left: -340, behavior: "smooth" });
    });

    nextBtn.addEventListener("click", function () {
        track.scrollBy({ left: 340, behavior: "smooth" });
    });
}

/* 6. Interactive "Curate Your Look" Style Recommender */
function setupStyleRecommender() {
    var eraButtons = document.querySelectorAll("[data-era]");
    var occasionButtons = document.querySelectorAll("[data-occasion]");
    var matchButton = document.getElementById("spin-style-btn");
    var resultTitle = document.getElementById("picker-result-title");
    var resultNote = document.getElementById("picker-result-note");

    if (!matchButton || !resultTitle || !resultNote) {
        return;
    }

    var selectedEra = "90s";
    var selectedOccasion = "everyday";

    function bindGroup(buttons, onSelect) {
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener("click", function () {
                for (var j = 0; j < buttons.length; j++) {
                    buttons[j].classList.remove("is-selected");
                }
                this.classList.add("is-selected");
                onSelect(this);
            });
        }
    }

    bindGroup(eraButtons, function (btn) {
        selectedEra = btn.getAttribute("data-era");
    });

    bindGroup(occasionButtons, function (btn) {
        selectedOccasion = btn.getAttribute("data-occasion");
    });

    matchButton.addEventListener("click", function () {
        var recommendation = "Rack 01: 90s Chore Jacket & Straight Denim";
        var note = "Ask at our Lado Sarai studio desk to pull heavyweight cotton workwear and measured straight-fit denim.";

        if (selectedOccasion === "statement") {
            recommendation = "Rack 01: Vintage Leather Bomber & Deadstock Frames";
            note = "Pair an oversized 80s/90s leather jacket with tinted acetate eyewear for an editorial silhouette.";
        } else if (selectedEra === "70s") {
            recommendation = "Rack 02: 70s Printed Silk Shirt & Brass Belt";
            note = "Explore fluid retro prints, wide collars, and warm earth-toned accessories.";
        } else if (selectedOccasion === "shoot") {
            recommendation = "Studio Pull: Editorial Styling Rack";
            note = "Book a private stylist pull for lookbooks, music videos, or campus fashion shoots.";
        }

        resultTitle.textContent = recommendation;
        resultNote.textContent = note;
    });
}

/* 7. FAQ Accordion */
function setupFaqAccordion() {
    var faqItems = document.querySelectorAll(".faq-item");

    if (!faqItems.length) {
        return;
    }

    for (var i = 0; i < faqItems.length; i++) {
        var btn = faqItems[i].querySelector(".faq-question");
        if (!btn) {
            continue;
        }

        btn.addEventListener("click", function () {
            var parent = this.closest(".faq-item");
            var isOpen = parent.classList.toggle("is-open");
            var icon = this.querySelector(".faq-icon");

            this.setAttribute("aria-expanded", isOpen ? "true" : "false");
            if (icon) {
                icon.textContent = isOpen ? "−" : "+";
            }
        });
    }
}

/* 8. Studio Visit & Styling Appointment Form */
function setupAppointmentForm() {
    var form = document.getElementById("booking-form");
    var statusBox = document.getElementById("form-status");
    var recipientEmail = "hello@delhivintageco.in";

    if (!form || !statusBox) {
        return;
    }

    function buildSummary() {
        var name = document.getElementById("visitor-name").value.trim();
        var phone = document.getElementById("visitor-phone").value.trim();
        var interest = document.getElementById("station-choice").value;
        var date = document.getElementById("visit-date").value.trim();
        var message = document.getElementById("visitor-message").value.trim();

        return (
            "Hello Delhi Vintage Co!\n" +
            "Name: " + name + "\n" +
            "Phone / Instagram: " + phone + "\n" +
            "Visit Type: " + interest + "\n" +
            "Preferred Day & Time: " + (date || "Tue–Sun between 11 AM – 7 PM") + "\n" +
            "Notes / Sizes: " + (message || "None")
        );
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var summary = buildSummary();
        var subject = encodeURIComponent("Studio Visit / Pull Request - Delhi Vintage Co");
        var body = encodeURIComponent(summary);

        statusBox.classList.add("is-visible");
        statusBox.textContent = "Opening your email app with your Lado Sarai studio request...";
        window.location.href = "mailto:" + recipientEmail + "?subject=" + subject + "&body=" + body;
    });
}

/* 9. Safe Image Fallback */
function setupImageFallbacks() {
    var fallbackUrl = "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80";
    var images = document.querySelectorAll("img");

    for (var i = 0; i < images.length; i++) {
        images[i].addEventListener("error", function () {
            if (this.getAttribute("data-fallback-applied") === "true") {
                return;
            }
            this.setAttribute("data-fallback-applied", "true");
            this.src = fallbackUrl;
        });
    }
}