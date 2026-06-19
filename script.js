// Mobile Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// Button Interaction
const alertBtn = document.getElementById("alertBtn");

alertBtn.addEventListener("click", () => {
    alert("Thank you for exploring this web application!");
});