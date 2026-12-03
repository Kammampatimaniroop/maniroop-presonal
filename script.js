
function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

// Typing animation
const words = ["Web Developer", "Programmer", "Designer"];
let wordIndex = 0;

function changeText() {
    const typing = document.getElementById("typing");

    typing.textContent = words[wordIndex];

    wordIndex = (wordIndex + 1) % words.length;
}

setInterval(changeText, 2000);

// Contact form
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        document.getElementById("formMessage").textContent =
            "Please fill in all fields.";
        return;
    }

    const subject = encodeURIComponent("Portfolio Contact Message");
    const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email +
        "\nMessage: " + message
    );

    document.getElementById("formMessage").textContent =
        "Opening your email application...";

    window.location.href =
        "mailto:maniroop.k2016@gmail.com?subject=" +
        subject + "&body=" + body;
});
