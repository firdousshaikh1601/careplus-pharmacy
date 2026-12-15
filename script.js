
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const categoryCards = document.querySelectorAll(".category-card");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

let selectedFilter = "all";

function filterCategories() {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    categoryCards.forEach(card => {
        const category = card.dataset.category;
        const cardText = card.innerText.toLowerCase();

        const matchesFilter =
            selectedFilter === "all" || category === selectedFilter;

        const matchesSearch = cardText.includes(searchText);

        if (matchesFilter && matchesSearch) {
            card.classList.remove("hidden");
            visibleCount++;
        } else {
            card.classList.add("hidden");
        }
    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        selectedFilter = button.dataset.filter;

        filterCategories();
    });
});

searchInput.addEventListener("input", filterCategories);

// WhatsApp contact settings
// Replace this with the real store number, including country code.
// Example format: 919876543210
const pharmacyWhatsAppNumber = "91XXXXXXXXXX";

const whatsappButton = document.getElementById("whatsappButton");

whatsappButton.href =
    "https://wa.me/" + pharmacyWhatsAppNumber +
    "?text=" + encodeURIComponent("Hello CarePlus Pharmacy, I have an enquiry.");

// Contact form opens WhatsApp with the customer's message
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const message = document.getElementById("customerMessage").value.trim();

    if (!name || !phone || !message) {
        alert("Please fill in all the fields.");
        return;
    }

    if (pharmacyWhatsAppNumber === "91XXXXXXXXXX") {
        alert("Please add the pharmacy's real WhatsApp number in script.js first.");
        return;
    }

    const whatsappMessage =
        "Hello CarePlus Pharmacy!\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Enquiry: " + message;

    const whatsappURL =
        "https://wa.me/" + pharmacyWhatsAppNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// Automatic copyright year
document.getElementById("year").textContent = new Date().getFullYear();
