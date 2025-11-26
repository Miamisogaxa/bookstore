// Toggle mobile menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Example cart functionality
const cartButtons = document.querySelectorAll(".product-card button");
cartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Item added to cart!");
  });
});
