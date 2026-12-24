// MOBILE NAVBAR

const menu = document.getElementById("menu");

const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});


// PORTFOLIO FILTER

const filterButtons = document.querySelectorAll(".filter-btn");

const designCards = document.querySelectorAll(".design-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category = button.getAttribute("data-filter");

        designCards.forEach(function (card) {

            const cardCategory = card.getAttribute("data-category");

            if (category === "all" || category === cardCategory) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});


// CONTACT FORM - WHATSAPP INTEGRATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    const whatsappMessage =
        "Hello Maaz Graphics!" +
        "\nName: " + name +
        "\nEmail: " + email +
        "\nProject: " + subject +
        "\nMessage: " + message;

    const whatsappURL =
        "https://wa.me/923482928049?text=" +
        encodeURIComponent(whatsappMessage);

    const whatsappWindow = window.open(whatsappURL, "_blank");

    if (!whatsappWindow) {

        window.location.href = whatsappURL;

    }

});


// BACK TO TOP BUTTON

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});