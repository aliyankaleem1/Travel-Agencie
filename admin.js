/* ==========================================================================
   Safar Tours & Travels — Admin Panel Logic
   Reads & manages bookings stored in localStorage ("safar_tours_bookings")
   ========================================================================== */

(() => {
    "use strict";

    const STORAGE_KEY = "safar_tours_bookings";
    const AUTH_KEY = "safar_admin_session";
    const ADMIN_USER = "admin";
    const ADMIN_PASS_HASH = "097979f568f1e5c9434f90fac74fe942d790dde0eba5ab4f450910b704f42640";

    const loginGate = document.getElementById("loginGate");
    const adminApp = document.getElementById("adminApp");
    const loginForm = document.getElementById("loginForm");
    const loginError = document.getElementById("loginError");
    const logoutBtn = document.getElementById("logoutBtn");

    async function sha256(text) {
        const data = new TextEncoder().encode(text);
        const buf = await crypto.subtle.digest("SHA-256", data);
        return Array.from(new Uint8Array(buf))
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("");
    }

    function showApp() {
        loginGate.hidden = true;
        adminApp.hidden = false;
        bookings = loadBookings();
        render();
    }

    function showLogin() {
        sessionStorage.removeItem(AUTH_KEY);
        adminApp.hidden = true;
        loginGate.hidden = false;
        loginForm.reset();
        loginError.textContent = "";
    }

    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const user = document.getElementById("loginUser").value.trim().toLowerCase();
            const pass = document.getElementById("loginPass").value;
            const hash = await sha256(pass);

            if (user === ADMIN_USER && hash === ADMIN_PASS_HASH) {
                sessionStorage.setItem(AUTH_KEY, "1");
                loginError.textContent = "";
                showApp();
            } else {
                loginError.textContent = "Invalid username or password.";
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", showLogin);
    }

    const SEED_BOOKINGS = [
        {
            id: "ST-1001",
            name: "Hamza Siddiqui",
            phone: "+92 300 4128931",
            email: "hamza.siddiqui@gmail.com",
            packageName: "Turkey Classic Tour",
            price: "$1,150 / PKR 320,000",
            date: "2027-01-18",
            guests: 2,
            status: "Confirmed",
            message: "Honeymoon package with Cappadocia hot-air balloon slot requested.",
            createdAt: "2026-12-20T11:20:00Z"
        },
        {
            id: "ST-1002",
            name: "Ayesha Khan",
            phone: "+92 321 9845120",
            email: "ayesha.k@outlook.com",
            packageName: "Dubai Luxury Escape",
            price: "$690 / PKR 192,000",
            date: "2027-01-09",
            guests: 4,
            status: "Pending",
            message: "Family trip, need adjoining rooms near Downtown Dubai.",
            createdAt: "2026-12-22T15:40:00Z"
        },
        {
            id: "ST-1003",
            name: "Usman Tariq",
            phone: "+92 333 5510294",
            email: "usman.tariq@yahoo.com",
            packageName: "Hunza & Skardu Valley",
            price: "PKR 68,000 / person",
            date: "2027-02-05",
            guests: 5,
            status: "Confirmed",
            message: "Executive coaster preferred from Islamabad.",
            createdAt: "2026-12-24T09:10:00Z"
        },
        {
            id: "ST-1004",
            name: "Sana Malik",
            phone: "+92 345 7781203",
            email: "sana.malik@gmail.com",
            packageName: "Baku & Shahdag Tour",
            price: "$540 / PKR 150,000",
            date: "2027-01-27",
            guests: 2,
            status: "Pending",
            message: "Please share flight schedule from Lahore.",
            createdAt: "2026-12-25T18:05:00Z"
        }
    ];

    function loadBookings() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BOOKINGS));
                return [...SEED_BOOKINGS];
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [...SEED_BOOKINGS];
        }
    }

    function saveBookings(list) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    function escapeHtml(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    let bookings = loadBookings();
    let currentFilter = "All";
    let searchQuery = "";

    const bodyEl = document.getElementById("bookingsBody");
    const emptyEl = document.getElementById("emptyState");
    const kpiTotal = document.getElementById("kpiTotal");
    const kpiPending = document.getElementById("kpiPending");
    const kpiConfirmed = document.getElementById("kpiConfirmed");
    const kpiTravellers = document.getElementById("kpiTravellers");

    function updateKPIs() {
        kpiTotal.textContent = bookings.length;
        kpiPending.textContent = bookings.filter((b) => b.status === "Pending").length;
        kpiConfirmed.textContent = bookings.filter((b) => b.status === "Confirmed").length;
        kpiTravellers.textContent = bookings.reduce((sum, b) => sum + (Number(b.guests) || 0), 0);
    }

    function getFiltered() {
        const q = searchQuery.trim().toLowerCase();
        return bookings.filter((b) => {
            const statusOk = currentFilter === "All" || b.status === currentFilter;
            if (!statusOk) return false;
            if (!q) return true;
            return [b.id, b.name, b.phone, b.email, b.packageName]
                .some((field) => String(field || "").toLowerCase().includes(q));
        });
    }

    function render() {
        updateKPIs();
        const rows = getFiltered();
        emptyEl.hidden = rows.length > 0;
        bodyEl.innerHTML = "";

        rows.forEach((b) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><span class="booking-id">${escapeHtml(b.id)}</span></td>
                <td>
                    <div class="cell-primary">${escapeHtml(b.name)}</div>
                    <div class="cell-sub">${escapeHtml(b.phone)} &middot; ${escapeHtml(b.email)}</div>
                </td>
                <td>
                    <div class="cell-primary">${escapeHtml(b.packageName)}</div>
                    <div class="cell-sub">${escapeHtml(b.price)}</div>
                </td>
                <td>${escapeHtml(b.date || "Flexible")}</td>
                <td>${escapeHtml(b.guests)}</td>
                <td>
                    <select class="status-select status-${escapeHtml(b.status)}" data-id="${escapeHtml(b.id)}" aria-label="Booking status for ${escapeHtml(b.name)}">
                        <option value="Pending" ${b.status === "Pending" ? "selected" : ""}>Pending</option>
                        <option value="Confirmed" ${b.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
                        <option value="Cancelled" ${b.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                    </select>
                </td>
                <td class="col-actions">
                    <button type="button" class="action-btn" data-view="${escapeHtml(b.id)}">VIEW</button>
                    <button type="button" class="action-btn action-btn-delete" data-delete="${escapeHtml(b.id)}">DELETE</button>
                </td>
            `;
            bodyEl.appendChild(tr);
        });
    }

    // Status change
    bodyEl.addEventListener("change", (e) => {
        const select = e.target.closest(".status-select");
        if (!select) return;
        const target = bookings.find((b) => b.id === select.dataset.id);
        if (!target) return;
        target.status = select.value;
        saveBookings(bookings);
        render();
    });

    // View & Delete actions
    const modal = document.getElementById("detailModal");
    const detailId = document.getElementById("detailId");
    const detailName = document.getElementById("detailName");
    const detailGrid = document.getElementById("detailGrid");
    const detailMessage = document.getElementById("detailMessage");

    function openDetail(b) {
        detailId.textContent = `${b.id}  ·  ${b.status.toUpperCase()}`;
        detailName.textContent = b.name;
        detailGrid.innerHTML = `
            <div class="detail-item"><span class="detail-label">PACKAGE</span><span class="detail-val">${escapeHtml(b.packageName)}</span></div>
            <div class="detail-item"><span class="detail-label">PRICE</span><span class="detail-val">${escapeHtml(b.price)}</span></div>
            <div class="detail-item"><span class="detail-label">PHONE / WHATSAPP</span><span class="detail-val">${escapeHtml(b.phone)}</span></div>
            <div class="detail-item"><span class="detail-label">EMAIL</span><span class="detail-val">${escapeHtml(b.email)}</span></div>
            <div class="detail-item"><span class="detail-label">DEPARTURE DATE</span><span class="detail-val">${escapeHtml(b.date || "Flexible")}</span></div>
            <div class="detail-item"><span class="detail-label">TRAVELLERS</span><span class="detail-val">${escapeHtml(b.guests)}</span></div>
        `;
        detailMessage.textContent = b.message || "No additional notes provided.";
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
    }

    function closeDetail() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
    }

    bodyEl.addEventListener("click", (e) => {
        const viewBtn = e.target.closest("[data-view]");
        if (viewBtn) {
            const b = bookings.find((x) => x.id === viewBtn.dataset.view);
            if (b) openDetail(b);
            return;
        }
        const delBtn = e.target.closest("[data-delete]");
        if (delBtn) {
            const id = delBtn.dataset.delete;
            if (!window.confirm(`Delete booking ${id}?`)) return;
            bookings = bookings.filter((x) => x.id !== id);
            saveBookings(bookings);
            render();
        }
    });

    document.getElementById("detailClose").addEventListener("click", closeDetail);
    document.getElementById("detailBackdrop").addEventListener("click", closeDetail);

    // Search & filter pills
    document.getElementById("searchInput").addEventListener("input", (e) => {
        searchQuery = e.target.value;
        render();
    });

    document.getElementById("filterPills").addEventListener("click", (e) => {
        const pill = e.target.closest(".filter-pill");
        if (!pill) return;
        currentFilter = pill.dataset.status;
        document.querySelectorAll(".filter-pill").forEach((p) => {
            p.classList.toggle("is-active", p === pill);
        });
        render();
    });

    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        currentFilter = "All";
        searchQuery = "";
        document.getElementById("searchInput").value = "";
        document.querySelectorAll(".filter-pill").forEach((p) => {
            p.classList.toggle("is-active", p.dataset.status === "All");
        });
        render();
    });

    // Export CSV
    document.getElementById("exportCsvBtn").addEventListener("click", () => {
        const headers = ["ID", "Name", "Phone", "Email", "Package", "Price", "Date", "Guests", "Status", "Notes"];
        const csvCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
        const lines = [
            headers.map(csvCell).join(","),
            ...bookings.map((b) =>
                [b.id, b.name, b.phone, b.email, b.packageName, b.price, b.date, b.guests, b.status, b.message]
                    .map(csvCell)
                    .join(",")
            )
        ];
        const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "safar-tours-bookings.csv";
        a.click();
        URL.revokeObjectURL(url);
    });

    // Live sync if booking submitted in another tab
    window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_KEY) {
            bookings = loadBookings();
            render();
        }
    });

    if (sessionStorage.getItem(AUTH_KEY) === "1") {
        showApp();
    } else {
        showLogin();
    }
})();
