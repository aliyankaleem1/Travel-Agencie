/* ==========================================================================
   GoflyGenix — Smooth Cinematic Scroll-Driven Motion Controller
   Pure easing & lerp interpolation (zero cartoon bounce)
   ========================================================================== */

(() => {
    "use strict";

    /* ---------- Tour Packages Data (every region with custom pricing) ---------- */
    const DESTINATIONS = [
        {
            id: "hunza",
            badge: "BEST SELLER",
            pinLabel: "HUNZA",
            pinX: 60,
            pinY: 36,
            location: "HUNZA · SKARDU · PASSU",
            title: "Hunza & Skardu Valley",
            duration: "7 Days · 6 Nights",
            price: "PKR 68,000 / person",
            description: "Snow-dusted Karakoram peaks, Attabad Lake cruises, ancient forts and peaceful mountain stays across Northern Pakistan.",
            rating: "4.9",
            tags: ["Mountains", "Family"],
            image: "https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Private 4x4 Jeep & executive coaster transfers",
                "Boutique valley resorts with daily breakfast & dinner",
                "Attabad Lake boating, Passu Cones & Baltit Fort tour",
                "Dedicated local mountain tour guide throughout"
            ]
        },
        {
            id: "dubai",
            badge: "POPULAR",
            pinLabel: "DUBAI",
            pinX: 54,
            pinY: 44,
            location: "DUBAI · ABU DHABI",
            title: "Dubai Luxury Escape",
            duration: "5 Days · 4 Nights",
            price: "$690 / PKR 192,000",
            description: "Soaring skyline views, thrilling desert dune safaris, Marina yacht dining and Grand Mosque sightseeing in one seamless package.",
            rating: "4.8",
            tags: ["Luxury", "Shopping"],
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "4-star hotel stay near Downtown with daily breakfast",
                "UAE tourist visa, return airport transfers included",
                "Desert Safari with BBQ dinner & live cultural show",
                "Burj Khalifa At The Top & Marina Dhow Cruise"
            ]
        },
        {
            id: "turkey",
            badge: "HONEYMOON",
            pinLabel: "TURKEY",
            pinX: 51,
            pinY: 31,
            location: "ISTANBUL · CAPPADOCIA",
            title: "Turkey Classic Tour",
            duration: "7 Days · 6 Nights",
            price: "$1,150 / PKR 320,000",
            description: "Historic mosques, Bosphorus sunset cruises, fairy chimneys and sunrise hot-air balloons across Istanbul and Cappadocia.",
            rating: "4.9",
            tags: ["Heritage", "Couples"],
            image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Boutique cave hotel in Cappadocia & Old City Istanbul stay",
                "Bosphorus cruise, Hagia Sophia & Grand Bazaar tour",
                "Domestic flight between Istanbul & Cappadocia",
                "Guided Red Tour through Göreme Open-Air Museum"
            ]
        },
        {
            id: "baku",
            badge: "VALUE TOUR",
            pinLabel: "BAKU",
            pinX: 56,
            pinY: 28,
            location: "BAKU · GABALA · SHAHDAG",
            title: "Baku & Shahdag Tour",
            duration: "5 Days · 4 Nights",
            price: "$540 / PKR 150,000",
            description: "Old City cobblestone charm, modern Flame Towers, mountain cable cars and lakeside retreats in Azerbaijan.",
            rating: "4.8",
            tags: ["City", "Budget"],
            image: "https://images.unsplash.com/photo-1616428753232-5d6f5f9e1a36?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Azerbaijan e-visa processing & return airport pickup",
                "4-star central Baku hotel with breakfast included",
                "Full-day Gabala & Shahdag cable car excursion",
                "Guided Old City, Highland Park & Flame Towers tour"
            ]
        },
        {
            id: "japan",
            badge: "PREMIUM",
            pinLabel: "JAPAN",
            pinX: 83,
            pinY: 36,
            location: "TOKYO · KYOTO · HAKONE",
            title: "Japan Sakura Journey",
            duration: "10 Days · 9 Nights",
            price: "$2,190 / PKR 610,000",
            description: "Lantern-lit wooden streets, sacred mountain shrines, Mount Fuji views and timeless tea ceremonies across Japan.",
            rating: "4.9",
            tags: ["Culture", "Food"],
            image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Shinkansen bullet train passes between Tokyo & Kyoto",
                "Traditional ryokan stay with private onsen in Hakone",
                "Guided Gion evening walk & matcha tea ceremony",
                "Mount Fuji sightseeing & Lake Ashi scenic cruise"
            ]
        },
        {
            id: "singapore",
            badge: "FAMILY SPECIAL",
            pinLabel: "SINGAPORE",
            pinX: 73,
            pinY: 57,
            location: "KUALA LUMPUR · SINGAPORE",
            title: "Singapore & Malaysia",
            duration: "6 Days · 5 Nights",
            price: "$890 / PKR 248,000",
            description: "A vibrant twin-country holiday pairing Petronas Towers and Genting Highlands with Marina Bay and Gardens by the Bay.",
            rating: "4.8",
            tags: ["Family", "City"],
            image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Twin-city 4-star stays with daily breakfast included",
                "Universal Studios Singapore & Sentosa Island tour",
                "Batu Caves & Genting Highlands cable car day trip",
                "Luxury coach transfer from KL to Singapore"
            ]
        },
        {
            id: "bali",
            badge: "ISLAND ESCAPE",
            pinLabel: "BALI",
            pinX: 77,
            pinY: 67,
            location: "UBUD · NUSA PENIDA",
            title: "Bali Island Retreat",
            duration: "6 Days · 5 Nights",
            price: "$790 / PKR 220,000",
            description: "Emerald rice terraces, sacred lake temples, ocean cliffs and private pool villas designed for complete relaxation.",
            rating: "4.9",
            tags: ["Wellness", "Beach"],
            image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Private villa in Ubud & beachfront resort in Seminyak",
                "Full-day Nusa Penida speedboat & island tour",
                "Tegalalang terraces, Uluwatu Temple & Kecak dance",
                "Complimentary couples Balinese spa ritual"
            ]
        },
        {
            id: "africa",
            badge: "SIGNATURE",
            pinLabel: "AFRICA",
            pinX: 46,
            pinY: 62,
            location: "MAASAI MARA · SERENGETI",
            title: "African Safari Magic",
            duration: "8 Days · 7 Nights",
            price: "$2,450 / PKR 680,000",
            description: "Witness sweeping savannahs, iconic wildlife migrations and quiet luxury tented camps under endless East African skies.",
            rating: "4.9",
            tags: ["Wildlife", "Nature"],
            image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=85",
            highlights: [
                "Daily private 4x4 game drives with master trackers",
                "Eco-luxury tented lodges with all meals included",
                "Optional dawn hot-air balloon safari over the plains",
                "Guided cultural visit with Maasai community elders"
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
                <span class="dest-badge">${d.badge}</span>
            </div>
            <div class="dest-card-body">
                <p class="dest-loc">${d.location}</p>
                <h3>${d.title}</h3>
                <div class="dest-meta-row">
                    <p class="dest-duration">${d.duration}</p>
                    <p class="dest-price">${d.price}</p>
                </div>
                <p class="dest-desc">${d.description}</p>
                <div class="dest-tags">
                    <span class="dest-rating">★ ${d.rating}</span>
                    ${d.tags.map((t) => `<span class="dest-tag">${t}</span>`).join("")}
                </div>
                <button type="button" class="dest-btn" data-index="${idx}">VIEW PACKAGE</button>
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
        destStackEl.style.transform = `translateY(-${index * 430}px)`;
        destCounterEl.textContent = `${String(index + 1).padStart(2, "0")} / ${String(DESTINATIONS.length).padStart(2, "0")}`;

        // Subtle cinematic pan toward active pin
        const d = DESTINATIONS[index];
        const panX = (58 - d.pinX) * 0.22;
        const panY = (48 - d.pinY) * 0.16;
        worldMapWrap.style.transform = `translate3d(${panX}%, ${panY}%, 0)`;
    }

    function scrollToDestinationIndex(index) {
        const section = document.getElementById("packages");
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
    const modalPrice = document.getElementById("modalPrice");
    const modalHighlights = document.getElementById("modalHighlights");
    let currentModalIdx = 0;

    function openModal(idx) {
        currentModalIdx = idx;
        const d = DESTINATIONS[idx];
        modalImg.src = d.image;
        modalImg.alt = d.title;
        modalMeta.textContent = `${d.location}  ·  ${d.duration}`;
        modalTitle.textContent = d.title;
        modalPrice.textContent = `Starting from ${d.price}`;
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
    document.getElementById("modalInquire").addEventListener("click", () => {
        const pkgSelect = document.getElementById("bfPackage");
        if (pkgSelect && DESTINATIONS[currentModalIdx]) {
            pkgSelect.value = DESTINATIONS[currentModalIdx].title;
        }
        closeModal();
    });

    /* ---------- Booking Form -> localStorage (syncs with admin.html) ---------- */
    const STORAGE_KEY = "safar_tours_bookings";
    const bfPackage = document.getElementById("bfPackage");
    const bookingForm = document.getElementById("bookingForm");
    const bfStatus = document.getElementById("bfStatus");

    if (bfPackage) {
        DESTINATIONS.forEach((d) => {
            const opt = document.createElement("option");
            opt.value = d.title;
            opt.textContent = `${d.title} — ${d.price}`;
            bfPackage.appendChild(opt);
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const selectedTitle = bfPackage.value;
            const pkg = DESTINATIONS.find((d) => d.title === selectedTitle) || DESTINATIONS[0];

            let list = [];
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                list = raw ? JSON.parse(raw) : [];
                if (!Array.isArray(list)) list = [];
            } catch {
                list = [];
            }

            const nextNum = 1001 + list.length + Math.floor(Math.random() * 1);
            const bookingId = `ST-${Math.max(nextNum, ...list.map((b) => parseInt(String(b.id).replace(/\D/g, ""), 10) || 1000)) + 1}`;

            const newBooking = {
                id: bookingId,
                name: document.getElementById("bfName").value.trim(),
                phone: document.getElementById("bfPhone").value.trim(),
                email: document.getElementById("bfEmail").value.trim(),
                packageName: pkg.title,
                price: pkg.price,
                date: document.getElementById("bfDate").value,
                guests: Number(document.getElementById("bfGuests").value) || 1,
                status: "Pending",
                message: document.getElementById("bfMessage").value.trim(),
                createdAt: new Date().toISOString()
            };

            list.unshift(newBooking);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

            bfStatus.textContent = `Booking request ${bookingId} received. Our team will contact you shortly.`;
            bookingForm.reset();
            bfPackage.value = pkg.title;
        });
    }

    /* ---------- Smooth Scroll Choreography Loop ---------- */
    const header = document.getElementById("siteHeader");
    const heroBg = document.getElementById("heroBg");
    const planeSection = document.getElementById("planeTransition");
    const planeTrack = document.getElementById("planeTrack");
    const editorialSection = document.getElementById("studio");
    const editorialTrack = document.getElementById("editorialTrack");
    const destSection = document.getElementById("packages");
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
