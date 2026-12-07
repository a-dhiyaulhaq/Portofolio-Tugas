// --- 1. Typing Animation Effect ---
const words = ["information system student", "Lover of Technology", "Data Enthusiast", "Front-End Learning", "UI/UX Explorer", "Tech Export", "Problem Solver", "Code Newbie"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");
const nameTypingElement = document.getElementById("name-typing-text");

function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typingSpeed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 2000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 500;
    }

    setTimeout(typeEffect, typingSpeed);
}

function typeNameEffect() {
    if (!nameTypingElement) {
        return;
    }

    const name = nameTypingElement.textContent;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    nameTypingElement.textContent = "";
    let charIndex = 0;

    function typeNextCharacter() {
        nameTypingElement.textContent = name.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex < name.length) {
            setTimeout(typeNextCharacter, 85);
        }
    }

    typeNextCharacter();
}

function updateDigitalClock() {
    const clockElement = document.getElementById("digital-clock");
    if (!clockElement) {
        return;
    }

    const now = new Date();
    const pad = (value) => String(value).padStart(2, "0");
    clockElement.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    clockElement.dateTime = now.toISOString();
}

function initializeStudyArchive() {
    const archive = document.getElementById("archive-list");
    const searchInput = document.getElementById("archive-search");
    const filterButtons = document.querySelectorAll(".archive-filter");
    const emptyMessage = document.getElementById("archive-empty");

    if (archive && searchInput && emptyMessage) {
        let activeFilter = "all";
        const cards = Array.from(archive.querySelectorAll(".archive-item"));

        function filterCards() {
            const query = searchInput.value.trim().toLocaleLowerCase();
            let visibleCount = 0;

            cards.forEach((card) => {
                const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
                const matchesSearch = card.textContent.toLocaleLowerCase().includes(query);
                const isVisible = matchesFilter && matchesSearch;
                card.hidden = !isVisible;
                if (isVisible) {
                    visibleCount++;
                }
            });

            emptyMessage.hidden = visibleCount > 0;
        }

        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                activeFilter = button.dataset.filter || "all";
                filterButtons.forEach((filterButton) => {
                    const isActive = filterButton === button;
                    filterButton.classList.toggle("is-active", isActive);
                    filterButton.setAttribute("aria-pressed", String(isActive));
                });
                filterCards();
            });
        });

        searchInput.addEventListener("input", filterCards);
        filterCards();
    }

    const backToTopButton = document.getElementById("back-to-top");
    if (backToTopButton) {
        const updateBackToTopVisibility = () => {
            backToTopButton.classList.toggle("is-visible", window.scrollY > 300);
        };

        window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
        backToTopButton.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
        updateBackToTopVisibility();
    }
}

// --- 3. Portfolio Tab Switcher ---
function switchTab(tabName) {
    // Hide all tab contents
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.add('hidden'));

    // Deactivate all tab buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        btn.classList.add('text-gray-400');
    });

    // Show selected content & set active button
    document.getElementById(`content-${tabName}`).classList.remove('hidden');
    const activeBtn = document.getElementById(`tab-${tabName}`);
    activeBtn.classList.add('active');
    activeBtn.classList.remove('text-gray-400');
}

// --- 4. Contact Form Handler ---
function handleFormSubmit(event) {
    event.preventDefault();
    alert("Terima kasih! Pesan Anda telah terkirim.");
    event.target.reset();
}

// Initialize functions when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
    typeNameEffect();
    updateDigitalClock();
    setInterval(updateDigitalClock, 1000);
    initializeStudyArchive();
});
// === NAVIGASI ORBIT GALAKSI ===
document.addEventListener("DOMContentLoaded", () => {
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    const orbitSvg = navMenu && navMenu.querySelector(".nav-orbit");
    const orbitPath = orbitSvg && orbitSvg.querySelector(".nav-orbit-track");
    const orbitItems = navMenu ? Array.from(navMenu.querySelectorAll(".orbit-item")) : [];

    if (!hamburgerBtn || !navMenu || !orbitSvg || !orbitPath || orbitItems.length === 0) {
        return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hoveredItems = new Set();
    const orbitLength = orbitPath.getTotalLength();
    let targetOpen = false;
    let openProgress = 0;
    let orbitProgress = 0;
    let previousFrame = 0;

    function setMenuOpen(isOpen) {
        targetOpen = isOpen;
        hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
        hamburgerBtn.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
        // Kelas ini memicu perubahan ikon sekaligus efek cahaya tombol.
        hamburgerBtn.classList.toggle("is-open", isOpen);
        navMenu.classList.toggle("is-open", isOpen);
        navMenu.classList.toggle("is-closing", !isOpen && openProgress > 0);
        navMenu.setAttribute("aria-hidden", String(!isOpen));
        navMenu.inert = !isOpen;

        if (isOpen) {
            orbitItems.forEach((item) => {
                item.tabIndex = -1;
            });
        }
    }

    hamburgerBtn.addEventListener("click", () => {
        setMenuOpen(!targetOpen);
    });

    orbitItems.forEach((item) => {
        item.addEventListener("pointerenter", () => hoveredItems.add(item));
        item.addEventListener("pointerleave", () => hoveredItems.delete(item));
        item.addEventListener("focus", () => hoveredItems.add(item));
        item.addEventListener("blur", () => hoveredItems.delete(item));
        item.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && targetOpen) {
            setMenuOpen(false);
            hamburgerBtn.focus();
        }
    });

    function animateOrbit(timestamp) {
        const elapsed = previousFrame ? Math.min(timestamp - previousFrame, 50) : 0;
        previousFrame = timestamp;

        if (!reducedMotion.matches && targetOpen && hoveredItems.size === 0) {
            orbitProgress = (orbitProgress + elapsed * 0.00006) % 1;
        }

        const progressDelta = targetOpen ? 1 - openProgress : -openProgress;
        openProgress = reducedMotion.matches
            ? Number(targetOpen)
            : openProgress + progressDelta * Math.min(1, elapsed * 0.008);

        if (!targetOpen && openProgress < 0.002) {
            openProgress = 0;
            navMenu.classList.remove("is-closing");
        }

        const buttonRect = hamburgerBtn.getBoundingClientRect();
        const orbitSize = orbitSvg.clientWidth;
        const centerX = orbitSize / 2;
        const centerY = orbitSvg.clientHeight / 2;
        navMenu.style.left = `${buttonRect.left + buttonRect.width / 2 - centerX}px`;
        navMenu.style.top = `${buttonRect.top + buttonRect.height / 2 - centerY}px`;

        orbitSvg.style.opacity = String(openProgress);
        orbitSvg.style.transformOrigin = `${centerX}px ${centerY}px`;
        orbitSvg.style.transform = `scale(${openProgress})`;
        orbitItems.forEach((item, index) => {
            const itemProgress = (orbitProgress + index / orbitItems.length) % 1;
            const point = orbitPath.getPointAtLength(itemProgress * orbitLength);
            const fadeIn = Math.min(1, itemProgress / 0.12);
            const fadeOut = Math.min(1, (1 - itemProgress) / 0.14);
            const visibility = Math.max(0, Math.min(fadeIn, fadeOut)) * openProgress;
            const x = point.x;
            const y = point.y;
            const itemX = centerX + (x - centerX) * openProgress;
            const itemY = centerY + (y - centerY) * openProgress;
            const hovered = hoveredItems.has(item);
            const scale = (0.55 + 0.45 * openProgress) * (hovered ? 1.1 : 1);

            item.style.left = `${itemX}px`;
            item.style.top = `${itemY}px`;
            item.style.opacity = String(visibility);
            item.style.zIndex = hovered ? "2" : "1";
            item.style.transform = `translate(-50%, -50%) scale(${scale})`;
            item.style.pointerEvents = visibility > 0.35 ? "auto" : "none";
            item.tabIndex = targetOpen && visibility > 0.35 ? 0 : -1;
        });

        requestAnimationFrame(animateOrbit);
    }

    requestAnimationFrame(animateOrbit);
});