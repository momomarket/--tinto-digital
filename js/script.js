// ======================================
// CONFIGURATION EMAILJS
// ======================================

emailjs.init({
    publicKey: "bp11Zl3Wj4-SGr2dq"
});

// ======================================
// MENU MOBILE
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            navMenu.classList.contains("active")
        );
    });

    navMenu.querySelectorAll("a").forEach((lien) => {
        lien.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// ======================================
// ANNEE AUTOMATIQUE
// ======================================

const annee = document.getElementById("currentYear");

if (annee) {
    annee.textContent = new Date().getFullYear();
}

// ======================================
// ANIMATIONS AU DEFILEMENT
// ======================================

const elements = document.querySelectorAll(
    ".service-card, .pricing-card, .method-card, .advantage-card"
);

if ("IntersectionObserver" in window) {
    const observateur = new IntersectionObserver((entrees) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elements.forEach((element) => {
        observateur.observe(element);
    });
}

// ======================================
// FORMULAIRE DE CONTACT EMAILJS
// ======================================

const formulaire = document.getElementById("contactForm");

if (formulaire) {
    formulaire.addEventListener("submit", async (event) => {
        event.preventDefault();

        const bouton = formulaire.querySelector(
            'button[type="submit"]'
        );

        const texteInitial = bouton.textContent;

        const donnees = {
            nom: document.getElementById("nom").value.trim(),
            entreprise: document.getElementById("entreprise").value.trim(),
            email: document.getElementById("email").value.trim(),
            telephone: document.getElementById("telephone").value.trim(),
            service: document.getElementById("service").value,
            message: document.getElementById("message").value.trim()
        };

        bouton.disabled = true;
        bouton.textContent = "Envoi en cours...";

        try {
            await emailjs.send(
                "service_u6mv1yh",
                "template_csdtcxz",
                donnees
            );

            alert("Votre demande a bien été envoyée ! Merci de votre confiance.");

            // Préparer le message WhatsApp
            const messageWhatsApp =
                "Bonjour TINTO DIGITAL !\n\n" +
                "Je souhaite demander un devis.\n\n" +
                "Nom : " + donnees.nom + "\n" +
                "Entreprise : " + donnees.entreprise + "\n" +
                "Email : " + donnees.email + "\n" +
                "Téléphone : " + donnees.telephone + "\n" +
                "Service : " + donnees.service + "\n\n" +
                "Description du projet :\n" + donnees.message;

            const lienWhatsApp =
                "https://wa.me/2250505186071?text=" +
                encodeURIComponent(messageWhatsApp);

            formulaire.reset();

        } catch (erreur) {
            console.error("Erreur EmailJS :", erreur);

            alert(
                "Impossible d'envoyer votre demande. Veuillez réessayer ou nous contacter directement."
            );

        } finally {
            bouton.disabled = false;
            bouton.textContent = texteInitial;
        }
    });
}