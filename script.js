// ===== Mobile menu toggle =====
const menu = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");
const sections = document.querySelectorAll("section[id]");

menu.onclick = () => {
    menu.classList.toggle("bx-x");
    navbar.classList.toggle("active");
};

// Close the mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("bx-x");
        navbar.classList.remove("active");
    });
});

// ===== Highlight the nav link of the section in view =====
window.onscroll = () => {
    const top = window.scrollY + 150;

    sections.forEach(sec => {
        const id = sec.getAttribute("id");
        const link = document.querySelector(`.navbar a[href="#${id}"]`);
        if (!link) return; // sections without their own nav link (e.g. research, leadership)

        if (top >= sec.offsetTop && top < sec.offsetTop + sec.offsetHeight) {
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        }
    });

    menu.classList.remove("bx-x");
    navbar.classList.remove("active");
};

// ===== Contact form: open the visitor's email app with the message filled in =====
const form = document.querySelector("#contact-form");

form.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.querySelector("#cf-name").value.trim();
    const email = document.querySelector("#cf-email").value.trim();
    const subject = document.querySelector("#cf-subject").value.trim();
    const message = document.querySelector("#cf-message").value.trim();

    const body = `${message}\n\n---\nFrom: ${name}\nEmail: ${email}`;

    window.location.href =
        "mailto:shreyasarkerdristy@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
});

// ===== Footer year =====
document.querySelector("#year").textContent = new Date().getFullYear();
