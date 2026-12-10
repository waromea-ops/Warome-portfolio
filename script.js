const API_URL = "https://formation-backend-ikaw.onrender.com";

// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            navLinks.classList.remove("active");
        }
    });
}

// FORMULAIRE DE CONTACT
const contactForm = document.getElementById("contactForm");
const statusMessage = document.getElementById("status");

if (contactForm && statusMessage) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        statusMessage.textContent = "Envoi en cours...";

        try {
            const response = await fetch(`${API_URL}/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ nom, email, message })
            });

            const resultat = await response.json();

            if (!response.ok) {
                throw new Error(resultat.erreur || "Erreur d'envoi");
            }

            statusMessage.textContent = "Message envoyé avec succès !";
            contactForm.reset();

        } catch (error) {
            console.error("Erreur :", error);
            statusMessage.textContent =
                "Échec de l'envoi. Réessayez.";
        }
    });
}

// ANIMATIONS AU DÉFILEMENT
const animatedElements = document.querySelectorAll(
    ".reveal, .hero-content, .hero-visual, .service-card"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    animatedElements.forEach((element) => {
        observer.observe(element);
    });
} else {
    animatedElements.forEach((element) => {
        element.classList.add("visible");
    });
}