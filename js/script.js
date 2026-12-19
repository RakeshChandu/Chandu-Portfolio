
// Current year in footer
document.getElementById("year").textContent =
  new Date().getFullYear();

// Mobile navigation
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.textContent = isOpen ? "✕" : "☰";
});

// Close navigation after clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "☰";
  });
});
