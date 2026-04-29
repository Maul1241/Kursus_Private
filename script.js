const toggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

// buka tutup menu
toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// klik di luar menu = nutup
document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove("active");
    }
});

// klik link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});