document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const modal = document.getElementById('popupModal');
    const modalContent = document.getElementById('modalContent');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    const packages = [
        { name: 'Hunza & Skardu Valley', price: 'PKR 45,000', duration: '7 Days' },
        { name: 'Dubai, UAE', price: '$650', duration: '5 Days' },
        { name: 'Istanbul, Turkey', price: '$850', duration: '6 Days' }
    ];

    function escapeHtml(value) {
        const div = document.createElement('div');
        div.textContent = value;
        return div.innerHTML;
    }

    // Navbar scroll effect
    const handleScroll = () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Scroll reveal animations
    const revealTargets = document.querySelectorAll(
        '.section-title, .destination-card, .service-box, .about-image, .about-text, .contact-wrapper'
    );

    revealTargets.forEach((el) => {
        el.classList.add('reveal');
        const parentGrid = el.closest('.grid');
        if (parentGrid) {
            const siblings = Array.from(parentGrid.children);
            const idx = siblings.indexOf(el);
            el.style.transitionDelay = `${idx * 100}ms`;
        }
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.14 }
        );
        revealTargets.forEach((el) => observer.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add('visible'));
    }

    // Modal helpers
    function openModal(html) {
        modalContent.innerHTML = html;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Booking Popup
    function showBookingPopup(destination, price, duration) {
        const safeDest = escapeHtml(destination || 'Custom Package');
        const safePrice = escapeHtml(price || 'Custom Quote');
        const safeDuration = escapeHtml(duration || 'Flexible');

        openModal(`
            <div class="modal-header">
                <div class="modal-icon"><i class="fa-solid fa-plane-departure"></i></div>
                <h3>Trip Booking Karein</h3>
                <p>Apni details darj karein, hamari team foran confirm karegi.</p>
            </div>
            <div class="modal-package-pill">
                <div>
                    <strong>${safeDest}</strong><br>
                    <small><i class="fa-solid fa-clock"></i> ${safeDuration}</small>
                </div>
                <span>${safePrice}</span>
            </div>
            <form class="modal-form" id="modalBookingForm">
                <label for="bookName">Aap Ka Naam</label>
                <input type="text" id="bookName" placeholder="e.g. Ali Khan" required>
                <label for="bookPhone">Phone / WhatsApp</label>
                <input type="tel" id="bookPhone" placeholder="e.g. +92 300 1234567" required>
                <label for="bookDate">Travel Date</label>
                <input type="date" id="bookDate" required>
                <label for="bookGuests">Guests</label>
                <select id="bookGuests">
                    <option>1 Person</option>
                    <option>2 Persons</option>
                    <option>3 - 5 Persons</option>
                    <option>Family (5+)</option>
                </select>
                <button type="submit" class="btn btn-primary btn-block">
                    <i class="fa-solid fa-check"></i> Confirm Booking
                </button>
            </form>
        `);

        const form = document.getElementById('modalBookingForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = escapeHtml(document.getElementById('bookName').value.trim());
            const phone = escapeHtml(document.getElementById('bookPhone').value.trim());
            const date = escapeHtml(document.getElementById('bookDate').value);
            const guests = escapeHtml(document.getElementById('bookGuests').value);

            showSuccessPopup(
                'Booking Request Received!',
                `Shukriya ${name}! Aapki booking request receive ho gayi hai.`,
                `
                    <div><strong>Package:</strong> ${safeDest} (${safePrice})</div>
                    <div><strong>Date:</strong> ${date}</div>
                    <div><strong>Guests:</strong> ${guests}</div>
                    <div><strong>Contact:</strong> ${phone}</div>
                `
            );
        });
    }

    function showSuccessPopup(title, subtitle, detailsHtml) {
        openModal(`
            <div class="modal-header">
                <div class="modal-icon success"><i class="fa-solid fa-circle-check"></i></div>
                <h3>${escapeHtml(title)}</h3>
                <p>${escapeHtml(subtitle)}</p>
            </div>
            <div class="modal-success-details">${detailsHtml}</div>
            <button type="button" class="btn btn-primary btn-block" id="modalDoneBtn">Theek Hai (Close)</button>
        `);
        document.getElementById('modalDoneBtn').addEventListener('click', closeModal);
    }

    // Attach to all "Book Now" buttons
    document.querySelectorAll('.open-booking-modal').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showBookingPopup(
                btn.dataset.destination,
                btn.dataset.price,
                btn.dataset.duration
            );
        });
    });

    // Hero Search Button Popup
    const heroSearchForm = document.getElementById('heroSearchForm');
    if (heroSearchForm) {
        heroSearchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = document.getElementById('searchDestination').value.trim();
            const date = document.getElementById('searchDate').value || 'Flexible';
            const guests = document.getElementById('searchGuests').value;

            const matches = query
                ? packages.filter((pkg) =>
                      pkg.name.toLowerCase().includes(query.toLowerCase())
                  )
                : packages;

            const listToShow = matches.length ? matches : packages;
            const resultsHtml = listToShow
                .map(
                    (pkg) => `
                    <div class="search-result-item">
                        <div>
                            <h4>${escapeHtml(pkg.name)}</h4>
                            <small>${escapeHtml(pkg.duration)} &bull; ${escapeHtml(pkg.price)}</small>
                        </div>
                        <button type="button" class="btn btn-primary search-book-btn"
                            data-destination="${escapeHtml(pkg.name)}"
                            data-price="${escapeHtml(pkg.price)}"
                            data-duration="${escapeHtml(pkg.duration)}">
                            Book
                        </button>
                    </div>
                `
                )
                .join('');

            openModal(`
                <div class="modal-header">
                    <div class="modal-icon"><i class="fa-solid fa-magnifying-glass-location"></i></div>
                    <h3>Available Packages</h3>
                    <p>${matches.length ? 'Aapki search ke mutabiq behtareen packages:' : 'Exact match nahi mila, magar yeh top packages available hain:'}</p>
                </div>
                <div class="search-summary-box">
                    <div><span>Destination:</span><strong>${escapeHtml(query || 'All Destinations')}</strong></div>
                    <div><span>Date:</span><strong>${escapeHtml(date)}</strong></div>
                    <div><span>Guests:</span><strong>${escapeHtml(guests)}</strong></div>
                </div>
                <div>${resultsHtml}</div>
            `);

            modalContent.querySelectorAll('.search-book-btn').forEach((btn) => {
                btn.addEventListener('click', () => {
                    showBookingPopup(
                        btn.dataset.destination,
                        btn.dataset.price,
                        btn.dataset.duration
                    );
                });
            });
        });
    }

    // About Section Callback Popup
    document.querySelectorAll('.open-callback-modal').forEach((btn) => {
        btn.addEventListener('click', () => {
            openModal(`
                <div class="modal-header">
                    <div class="modal-icon"><i class="fa-solid fa-headset"></i></div>
                    <h3>Muft Mashwara & Callback</h3>
                    <p>Apna number dein, hamare travel expert 10 minute mein call karenge.</p>
                </div>
                <form class="modal-form" id="callbackForm">
                    <label for="cbName">Aap Ka Naam</label>
                    <input type="text" id="cbName" placeholder="Aap ka naam" required>
                    <label for="cbPhone">Phone / WhatsApp Number</label>
                    <input type="tel" id="cbPhone" placeholder="+92 300 1234567" required>
                    <label for="cbTopic">Kis Package Mein Dilchaspi Hai?</label>
                    <select id="cbTopic">
                        <option>Northern Areas Tour</option>
                        <option>Dubai / International Tour</option>
                        <option>Umrah &amp; Hajj Package</option>
                        <option>Visa &amp; Air Ticket</option>
                    </select>
                    <button type="submit" class="btn btn-primary btn-block">
                        <i class="fa-solid fa-phone"></i> Call Request Bhejein
                    </button>
                </form>
            `);

            document.getElementById('callbackForm').addEventListener('submit', (e) => {
                e.preventDefault();
                const name = escapeHtml(document.getElementById('cbName').value.trim());
                const phone = escapeHtml(document.getElementById('cbPhone').value.trim());
                const topic = escapeHtml(document.getElementById('cbTopic').value);

                showSuccessPopup(
                    'Callback Scheduled!',
                    `Shukriya ${name}! Hamari team jald aap se rabta karegi.`,
                    `
                        <div><strong>Topic:</strong> ${topic}</div>
                        <div><strong>Phone:</strong> ${phone}</div>
                    `
                );
            });
        });
    });

    // Contact Form Popup
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = escapeHtml(document.getElementById('contactName').value.trim());
            const email = escapeHtml(document.getElementById('contactEmail').value.trim());
            const phone = escapeHtml(document.getElementById('contactPhone').value.trim());
            const dest = escapeHtml(
                document.getElementById('contactDestination').value.trim() || 'General Inquiry'
            );

            contactForm.reset();
            showSuccessPopup(
                'Paigham Bhej Diya Gaya!',
                `Shukriya ${name}! Aapka message hamein mil gaya hai.`,
                `
                    <div><strong>Destination:</strong> ${dest}</div>
                    <div><strong>Email:</strong> ${email}</div>
                    <div><strong>Phone:</strong> ${phone}</div>
                `
            );
        });
    }
});
