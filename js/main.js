
// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

function setupMobileMenu() {
    const menuBtn = document.querySelector("#menu-btn");
    const mobileMenu = document.querySelector("#mobile-menu");

    if (!menuBtn || !mobileMenu) return;

    function closeMenu() {
        mobileMenu.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
    }

    menuBtn.addEventListener("click", function () {
        mobileMenu.classList.toggle("hidden");

        const isOpen = !mobileMenu.classList.contains("hidden");

        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" &&
            !mobileMenu.classList.contains("hidden")) {
            closeMenu();
            menuBtn.focus();
        }
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });
}


// ==========================================
// 2. LIGHT AND DARK MODE
// ==========================================

function setupTheme() {
    const themeBtn = document.querySelector("#theme-btn");
    const page = document.documentElement;

    if (!themeBtn) return;

    themeBtn.addEventListener("click", function () {
        page.classList.toggle("dark");

        const isDark = page.classList.contains("dark");

        themeBtn.textContent = isDark ? "☀️" : "🌙";

        themeBtn.setAttribute("aria-pressed", isDark);

        themeBtn.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    });
}


// ==========================================
// 3. PROJECT FILTERING
// ==========================================

function setupProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const category = button.dataset.filter;

            projectCards.forEach(function (card) {

                const categories = card.dataset.category.split(" ");

                const matches =
                    category === "all" ||
                    categories.includes(category);

                card.classList.toggle("hidden", !matches);
            });

            filterButtons.forEach(function (btn) {
                btn.classList.remove("bg-orange-500", "text-white");
                btn.classList.add("bg-gray-200", "text-gray-800");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.remove("bg-gray-200", "text-gray-800");
            button.classList.add("bg-orange-500", "text-white");
            button.setAttribute("aria-pressed", "true");
        });
    });
}


// ==========================================
// 4. CONTACT FORM VALIDATION
// ==========================================

function showError(input, message) {
    const error = document.querySelector(`#${input.id}-error`);

    error.textContent = message;

    input.classList.add("border-red-500");

    input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
    const error = document.querySelector(`#${input.id}-error`);

    error.textContent = "";

    input.classList.remove("border-red-500");

    input.setAttribute("aria-invalid", "false");
}

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}

function setupContactForm() {
    const form = document.querySelector("#contact-form");

    if (!form) return;

    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const subject = document.querySelector("#subject");
    const message = document.querySelector("#message");
    const success = document.querySelector("#form-success");

    const fields = [name, email, subject, message];

    fields.forEach(function (field) {
        field.addEventListener("input", function () {
            clearError(field);
            success.classList.add("hidden");
        });
    });

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let isValid = true;

        success.classList.add("hidden");

        fields.forEach(clearError);

        // Validate name

        if (name.value.trim() === "") {
            showError(name, "Please enter your name.");
            isValid = false;
        }

        // Validate email

        if (email.value.trim() === "") {
            showError(email, "Please enter your email.");
            isValid = false;

        } else if (!isValidEmail(email.value.trim())) {
            showError(email, "Please enter a valid email address.");
            isValid = false;
        }

        // Validate subject

        if (subject.value === "") {
            showError(subject, "Please select a subject.");
            isValid = false;
        }

        // Validate message

        if (message.value.trim() === "") {
            showError(message, "Please enter your message.");
            isValid = false;
        }

        // Display validation result

        if (isValid) {
            success.textContent =
                "Form validated successfully!";

            success.classList.remove("hidden");

            form.reset();

        } else {
            form.querySelector('[aria-invalid="true"]').focus();
        }
    });
}


// ==========================================
// 5. BACK TO TOP BUTTON
// ==========================================

function setupBackToTop() {
    const topBtn = document.querySelector("#back-to-top");

    if (!topBtn) return;

    function updateButton() {
        topBtn.classList.toggle("hidden", window.scrollY <= 300);
    }

    window.addEventListener("scroll", updateButton);

    topBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    updateButton();
}


// ==========================================
// 6. INITIALIZE ALL FUNCTIONS
// ==========================================

setupMobileMenu();
setupTheme();
setupProjectFilters();
setupContactForm();
setupBackToTop();
