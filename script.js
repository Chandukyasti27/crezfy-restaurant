// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// MENU CATEGORY FILTER
const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.dataset.filter;

    foodCards.forEach(card => {
      const matches = selectedCategory === "all" ||
        card.dataset.category === selectedCategory;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// WHATSAPP CONTACT
// Replace this placeholder with the business WhatsApp number,
// including country code and without +, spaces or dashes.
const whatsappNumber = "91XXXXXXXXXX";
const whatsappMessage =
  "Hello Crezfy! I would like to know more about your restaurant.";

const whatsappButton = document.getElementById("whatsappButton");
whatsappButton.href =
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";
