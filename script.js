// Toggle mobile navigation menu
function toggleMenu() {
    const navList = document.querySelector("nav ul");
    navList.classList.toggle("mobile-nav");
}

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Filter projects by category
function filterProjects(category) {
    const cards = document.querySelectorAll(".project-card");

    cards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");

        if (category === "all" || category === cardCategory) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    });
}


// Open lightbox
function openLightbox(src) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    lightbox.style.display = "flex";
    lightboxImg.src = src;
}

// Close lightbox
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// Attach click events to project images
document.querySelectorAll(".project-img").forEach(img => {
    img.addEventListener("click", () => {
        openLightbox(img.src);
    });
});

// Contact form validation
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const successMessage = document.getElementById("form-success");

// Helper: validate email format
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Real-time validation
nameInput.addEventListener("input", () => {
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required.";
        nameError.style.display = "block";
        nameInput.classList.add("error");
    } else {
        nameError.style.display = "none";
        nameInput.classList.remove("error");
    }
});

emailInput.addEventListener("input", () => {
    if (!isValidEmail(emailInput.value)) {
        emailError.textContent = "Please enter a valid email.";
        emailError.style.display = "block";
        emailInput.classList.add("error");
    } else {
        emailError.style.display = "none";
        emailInput.classList.remove("error");
    }
});

messageInput.addEventListener("input", () => {
    if (messageInput.value.trim() === "") {
        messageError.textContent = "Message cannot be empty.";
        messageError.style.display = "block";
        messageInput.classList.add("error");
    } else {
        messageError.style.display = "none";
        messageInput.classList.remove("error");
    }
});

// Submit validation
form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent actual submission for now

    let valid = true;

    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required.";
        nameError.style.display = "block";
        nameInput.classList.add("error");
        valid = false;
    }

    if (!isValidEmail(emailInput.value)) {
        emailError.textContent = "Please enter a valid email.";
        emailError.style.display = "block";
        emailInput.classList.add("error");
        valid = false;
    }

    if (messageInput.value.trim() === "") {
        messageError.textContent = "Message cannot be empty.";
        messageError.style.display = "block";
        messageInput.classList.add("error");
        valid = false;
    }

    if (valid) {
        successMessage.textContent = "Your message has been sent successfully!";
        successMessage.style.display = "block";

        // Clear fields
        form.reset();

        // Remove error styles
        nameInput.classList.remove("error");
        emailInput.classList.remove("error");
        messageInput.classList.remove("error");
    }
});


