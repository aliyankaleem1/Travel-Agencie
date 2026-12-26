/* ==========================================================================
   GoflyGenix — Smooth Cinematic Scroll-Driven Motion Controller
   Pure easing & lerp interpolation (zero cartoon bounce)
   ========================================================================== */

(() => {
    "use strict";

    /* ---------- Destinations Data (exact order from video) ---------- */
    const DESTINATIONS = [
        {
            id: "rajasthan",
            pinLabel: "RAJASTHAN",
            pinX: 62,
            pinY: 42,
            location: "JAIPUR · JODHPUR · JAISALMER",
            title: "Royal Rajasthan Explorer",
            duration: "7 Days · 3 Cities",
            description: "Journey through the land of maharajas — magnificent forts, painted havelis, desert dunes and golden sunsets across royal Rajasthan.",
            rating: "4.9",
            tags: ["Heritage", "Culture"],
            image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Private sunrise walk at Amber Fort & Hawa Mahal",
                "Boutique heritage palace stays in Jaipur & Jodhpur",
                "Sunset camel caravan & starlit camp in Jaisalmer",
                "Curated local culinary trail with historian guide"
            ]
        },
        {
            id: "japan",
            pinLabel: "JAPAN",
            pinX: 83,
            pinY: 36,
            location: "TOKYO · KYOTO · HAKONE",
            title: "Japan Sakura Journey",
            duration: "10 Days · 3 Cities",
            description: "Lantern-lit wooden streets, sacred mountain shrines and timeless tea ceremonies crafted across Japan’s most poetic seasons.",
            rating: "4.9",
            tags: ["Culture", "Food"],
            image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Evening private stroll through Gion & Yasaka Pagoda",
                "Traditional ryokan stay with natural onsen in Hakone",
                "Guided kaiseki tasting & Kyoto matcha ceremony",
                "Scenic Shinkansen bullet train transfers throughout"
            ]
        },
        {
            id: "dubai",
            pinLabel: "DUBAI",
            pinX: 54,
            pinY: 44,
            location: "DUBAI · DESERT",
            title: "Dubai Luxury Escape",
            duration: "5 Days · 2 Zones",
            description: "An unforgettable juxtaposition of soaring skyscrapers and serene desert dunes — thrilling dune safaris and curated skyline views.",
            rating: "4.8",
            tags: ["Luxury", "Adventure"],
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Five-star suite overlooking the Downtown skyline",
                "Private vintage Land Rover desert conservation safari",
                "Sunset yacht cruise along Dubai Marina & Palm",
                "Old Dubai souks & curated architectural tour"
            ]
        },
        {
            id: "singapore",
            pinLabel: "SINGAPORE",
            pinX: 73,
            pinY: 57,
            location: "MARINA BAY · SENTOSA",
            title: "Singapore City Bliss",
            duration: "4 Days · 1 City",
            description: "The Lion City — a harmonious fusion of biophilic architecture, lush sky gardens, vibrant hawker kitchens and serene waterfronts.",
            rating: "4.8",
            tags: ["City", "Family"],
            image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "After-hours walk through Gardens by the Bay conservatories",
                "Michelin-recognized hawker food evening tour",
                "Heritage walk across Kampong Glam & Chinatown",
                "Harbourfront luxury stay with Marina Bay views"
            ]
        },
        {
            id: "africa",
            pinLabel: "AFRICA",
            pinX: 46,
            pinY: 62,
            location: "MAASAI MARA · SERENGETI",
            title: "African Safari Magic",
            duration: "8 Days · 2 Parks",
            description: "Witness the Great Migration on the sweeping savannahs of East Africa from quiet luxury tented camps under endless night skies.",
            rating: "4.9",
            tags: ["Wildlife", "Nature"],
            image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Dawn hot-air balloon glide over the Maasai Mara",
                "Private game drives with master conservation trackers",
                "Eco-luxury tented lodges with bush dining",
                "Cultural visit with Maasai community elders"
            ]
        },
        {
            id: "bali",
            pinLabel: "BALI",
            pinX: 77,
            pinY: 67,
            location: "UBUD · ULUWATU",
            title: "Bali Spiritual Retreat",
            duration: "6 Days · 2 Regions",
            description: "Emerald rice terraces, sacred lake temples and oceanfront cliff sanctuaries designed for stillness, restoration and wonder.",
            rating: "4.9",
            tags: ["Wellness", "Nature"],
            image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Sunrise blessing ceremony at Ulun Danu Beratan Temple",
                "Private jungle villa stay surrounded by Ubud terraces",
                "Guided breathwork, sound healing & Balinese spa ritual",
                "Cliffside sunset dinner overlooking Uluwatu ocean"
            ]
        }
    ];

    /* ---------- Helper utilities ---------- */
    const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
    const lerp = (a, b, t) => a + (b - a) * t;

    /* ---------- Preloader Sequence (00:00 - 00:03) ---------- */
    function runPreloader() {
        const preloader = document.getElementById("preloader");
        const windowEl = document.getElementById("preloaderWindow");
        const imgs = Array.from(preloader.querySelectorAll(".preloader-img"));

        let activeIdx = 0;
        setTimeout(() => windowEl.classList.add("is-open"), 280);

        const cycle = setInterval(() => {
            imgs[activeIdx].classList.remove("is-active");
            activeIdx = (activeIdx + 1) % imgs.length;
            imgs[activeIdx].classList.add("is-active");
        }, 420);

        setTimeout(() => {
            clearInterval(cycle);
            imgs.forEach((img, i) => img.classList.toggle("is-active", i === imgs.length - 1));
            preloader.classList.add("is-expanding");
            windowEl.style.width = "100vw";
            windowEl.style.height = "100vh";
        }, 1750);

        setTimeout(() => {
            preloader.classList.add("is-done");
            document.body.classList.remove("is-loading");
        }, 2550);
    }

    /* ---------- Full-Screen Menu Toggle ---------- */
    const menuToggle = document.getElementById("menuToggle");
    const menuLabel = document.getElementById("menuLabel");
    const menuOverlay = document.getElementById("menuOverlay");

    function setMenu(open) {
        menuToggle.classList.toggle("is-open", open);
        menuOverlay.classList.toggle("is-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuOverlay.setAttribute("aria-hidden", String(!open));
        menuLabel.textContent = open ? "CLOSE" : "MENU";
        document.body.style.overflow = open ? "hidden" : "";
    }

    menuToggle.addEventListener("click", () => {
        setMenu(!menuOverlay.classList.contains("is-open"));
    });

    document.querySelectorAll("[data-menu-close]").forEach((link) => {
        link.addEventListener("click", () => setMenu(false));
    });

    /* ---------- Build Destinations DOM ---------- */
    const destBgsEl = document.getElementById("destBgs");
    const destStackEl = document.getElementById("destCardStack");
    const mapPinsEl = document.getElementById("mapPins");
    const destCounterEl = document.getElementById("destCounter");
    const worldMapWrap = document.getElementById("worldMapWrap");

    DESTINATIONS.forEach((d, idx) => {
        // Background crossfade photo
        const bg = document.createElement("img");
        bg.src = d.image;
        bg.alt = "";
        bg.className = "dest-bg-item" + (idx === 0 ? " is-active" : "");
        destBgsEl.appendChild(bg);

        // Sliding white card
        const card = document.createElement("article");
        card.className = "dest-card";
        card.innerHTML = `
            <div class="dest-card-media">
                <img src="${d.image}" alt="${d.title}">
                <span class="dest-badge">BEST SELLER</span>
            </div>
            <div class="dest-card-body">
                <p class="dest-loc">${d.location}</p>
                <h3>${d.title}</h3>
                <p class="dest-duration">${d.duration}</p>
                <p class="dest-desc">${d.description}</p>
                <div class="dest-tags">
                    <span class="dest-rating">★ ${d.rating}</span>
                    ${d.tags.map((t) => `<span class="dest-tag">${t}</span>`).join("")}
                </div>
                <button type="button" class="dest-btn" data-index="${idx}">READ ME NOW</button>
            </div>
        `;
        destStackEl.appendChild(card);

        // Interactive map pin
        const pin = document.createElement("button");
        pin.type = "button";
        pin.className = "map-pin" + (idx === 0 ? " is-active" : "");
        pin.style.left = `${d.pinX}%`;
        pin.style.top = `${d.pinY}%`;
        pin.innerHTML = `<span class="map-pin-dot"></span><span>${d.pinLabel}</span>`;
        pin.addEventListener("click", () => {
            setActiveDestination(idx);
            scrollToDestinationIndex(idx);
        });
        mapPinsEl.appendChild(pin);
    });

    const bgItems = Array.from(destBgsEl.querySelectorAll(".dest-bg-item"));
    const pinItems = Array.from(mapPinsEl.querySelectorAll(".map-pin"));
    let activeDestIndex = -1;

    function setActiveDestination(index) {
        if (index === activeDestIndex) return;
        activeDestIndex = index;

        bgItems.forEach((el, i) => el.classList.toggle("is-active", i === index));
        pinItems.forEach((el, i) => el.classList.toggle("is-active", i === index));
        destStackEl.style.transform = `translateY(-${index * 410}px)`;
        destCounterEl.textContent = `${String(index + 1).padStart(2, "0")} / ${String(DESTINATIONS.length).padStart(2, "0")}`;

        // Subtle cinematic pan toward active pin
        const d = DESTINATIONS[index];
        const panX = (58 - d.pinX) * 0.22;
        const panY = (48 - d.pinY) * 0.16;
        worldMapWrap.style.transform = `translate3d(${panX}%, ${panY}%, 0)`;
    }

    function scrollToDestinationIndex(index) {
        const section = document.getElementById("destinations");
        const maxScroll = section.offsetHeight - window.innerHeight;
        const ratio = index / (DESTINATIONS.length - 1);
        window.scrollTo({
            top: section.offsetTop + ratio * maxScroll,
            behavior: "smooth"
        });
    }

    setActiveDestination(0);

    /* ---------- Dotted World Map Canvas ---------- */
    const mapCanvas = document.getElementById("worldMapCanvas");
    const mapCtx = mapCanvas.getContext("2d");

    // Simplified continent polygons (normalized 0..1 coordinates)
    const CONTINENTS = [
        // North America
        [[0.04,0.18],[0.16,0.14],[0.27,0.18],[0.31,0.29],[0.26,0.39],[0.22,0.47],[0.18,0.44],[0.12,0.34],[0.06,0.27]],
        // South America
        [[0.22,0.50],[0.31,0.55],[0.35,0.68],[0.29,0.86],[0.24,0.84],[0.21,0.67]],
        // Europe
        [[0.43,0.19],[0.56,0.16],[0.60,0.25],[0.54,0.33],[0.45,0.35],[0.41,0.27]],
        // Africa
        [[0.41,0.38],[0.54,0.37],[0.59,0.50],[0.55,0.72],[0.47,0.78],[0.42,0.60],[0.39,0.47]],
        // Asia
        [[0.55,0.16],[0.86,0.17],[0.91,0.32],[0.85,0.45],[0.76,0.58],[0.65,0.53],[0.58,0.43],[0.53,0.32]],
        // Australia
        [[0.75,0.67],[0.88,0.66],[0.91,0.79],[0.82,0.85],[0.74,0.78]]
    ];

    function pointInPoly(x, y, poly) {
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            const xi = poly[i][0], yi = poly[i][1];
            const xj = poly[j][0], yj = poly[j][1];
            const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
            if (intersect) inside = !inside;
        }
        return inside;
    }

    function drawDottedMap() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = mapCanvas.clientWidth;
        const h = mapCanvas.clientHeight;
        if (!w || !h) return;

        mapCanvas.width = w * dpr;
        mapCanvas.height = h * dpr;
        mapCtx.scale(dpr, dpr);
        mapCtx.clearRect(0, 0, w, h);

        const step = 13;
        for (let y = step; y < h; y += step) {
            for (let x = step; x < w; x += step) {
                const nx = x / w;
                const ny = y / h;
                const onLand = CONTINENTS.some((poly) => pointInPoly(nx, ny, poly));
                mapCtx.fillStyle = onLand ? "rgba(255, 255, 255, 0.24)" : "rgba(255, 255, 255, 0.035)";
                mapCtx.beginPath();
                mapCtx.arc(x, y, onLand ? 1.7 : 1.0, 0, Math.PI * 2);
                mapCtx.fill();
            }
        }
    }

    drawDottedMap();
    window.addEventListener("resize", drawDottedMap);

    /* ---------- Destination Detail Modal ---------- */
    const modal = document.getElementById("destModal");
    const modalImg = document.getElementById("modalImg");
    const modalMeta = document.getElementById("modalMeta");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalHighlights = document.getElementById("modalHighlights");

    function openModal(idx) {
        const d = DESTINATIONS[idx];
        modalImg.src = d.image;
        modalImg.alt = d.title;
        modalMeta.textContent = `${d.location}  ·  ${d.duration}`;
        modalTitle.textContent = d.title;
        modalDesc.textContent = d.description;
        modalHighlights.innerHTML = d.highlights.map((h) => `<li>${h}</li>`).join("");
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    destStackEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".dest-btn");
        if (btn) openModal(Number(btn.dataset.index));
    });

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", closeModal);
    document.getElementById("modalInquire").addEventListener("click", closeModal);

    /* ---------- Smooth Scroll Choreography Loop ---------- */
    const header = document.getElementById("siteHeader");
    const heroBg = document.getElementById("heroBg");
    const planeSection = document.getElementById("planeTransition");
    const planeTrack = document.getElementById("planeTrack");
    const editorialSection = document.getElementById("studio");
    const editorialTrack = document.getElementById("editorialTrack");
    const destSection = document.getElementById("destinations");
    const waterfallSection = document.querySelector(".waterfall-section");
    const waterfallBg = document.getElementById("waterfallBg");
    const themedSections = Array.from(document.querySelectorAll("[data-theme]"));

    let planeCurrent = -120;
    let editorialCurrent = 0;

    function getProgress(el) {
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        if (total <= 0) return 0;
        return clamp(-rect.top / total, 0, 1);
    }

    function updateHeaderTheme() {
        const checkY = 48;
        let isLight = false;
        for (const sec of themedSections) {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= checkY && rect.bottom >= checkY) {
                isLight = sec.dataset.theme === "light";
                break;
            }
        }
        header.classList.toggle("is-light", isLight && !menuOverlay.classList.contains("is-open"));
    }

    function animate() {
        const vh = window.innerHeight;
        const vw = window.innerWidth;

        // 1. Subtle Hero Parallax
        const heroScroll = clamp(window.scrollY / vh, 0, 1);
        heroBg.style.transform = `translate3d(0, ${heroScroll * 65}px, 0) scale(${1.06 + heroScroll * 0.05})`;

        // 2. Airplane Fly-Across driven by scroll (smooth lerp)
        const planeProgress = getProgress(planeSection);
        const planeTarget = lerp(-85, 85, planeProgress);
        planeCurrent = lerp(planeCurrent, planeTarget, 0.09);
        planeTrack.style.transform = `translate3d(${planeCurrent}vw, 0, 0)`;

        // 3. Editorial Horizontal Showcase (desktop only)
        if (vw > 900) {
            const edProgress = getProgress(editorialSection);
            const maxShift = Math.max(0, editorialTrack.scrollWidth - vw);
            const edTarget = -edProgress * maxShift;
            editorialCurrent = lerp(editorialCurrent, edTarget, 0.085);
            editorialTrack.style.transform = `translate3d(${editorialCurrent}px, 0, 0)`;
        }

        // 4. Destinations Map Pin & Card Synchronization
        const destProgress = getProgress(destSection);
        const destIdx = Math.min(
            DESTINATIONS.length - 1,
            Math.max(0, Math.round(destProgress * (DESTINATIONS.length - 1)))
        );
        if (destSection.getBoundingClientRect().top <= vh * 0.4 && destSection.getBoundingClientRect().bottom >= 0) {
            setActiveDestination(destIdx);
        }

        // 5. Waterfall Subtle Parallax
        const wfRect = waterfallSection.getBoundingClientRect();
        if (wfRect.top < vh && wfRect.bottom > 0) {
            const wfProg = clamp((vh - wfRect.top) / (vh + wfRect.height), 0, 1);
            waterfallBg.style.transform = `translate3d(0, ${(wfProg - 0.5) * 60}px, 0) scale(1.08)`;
        }

        // 6. Adaptive Header Color
        updateHeaderTheme();

        requestAnimationFrame(animate);
    }

    runPreloader();
    requestAnimationFrame(animate);
})();
