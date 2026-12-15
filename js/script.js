// ======================================
// 1. TIME-BASED GREETING
// ======================================

const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (currentHour < 12) {

    greeting.textContent = "Good Morning! Welcome to ECOLOOM 🌿";

} else if (currentHour < 17) {

    greeting.textContent = "Good Afternoon! Welcome to ECOLOOM 🌿";

} else {

    greeting.textContent = "Good Evening! Welcome to ECOLOOM 🌿";

}


// ======================================
// 2. CURRENT YEAR IN FOOTER
// ======================================

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();


// ======================================
// 3. DARK / LIGHT THEME TOGGLE
// ======================================

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeToggle.textContent = "☀️";

    } else {

        themeToggle.textContent = "🌙";

    }

});


// ======================================
// 4. PRODUCT ARRAY
// ======================================

const products = [

    {
        name: "Organic Tomatoes",
        description: "Fresh and naturally grown tomatoes.",
        price: 60,
        image: "images/Tomato.jpg"
    },

    {
        name: "Fresh Spinach",
        description: "Healthy and fresh green spinach.",
        price: 30,
        image: "images/spinanch.jpg"
    },

    {
        name: "Organic Carrots",
        description: "Crunchy and nutritious organic carrots.",
        price: 50,
        image: "images/Carrot.jpg"
    },

    {
        name: "Cotton Tote Bag",
        description: "Reusable cotton bag for daily shopping.",
        price: 149,
        image: "images/cotton-bag.jpg"
    },

    {
        name: "Jute Shopping Bag",
        description: "Strong and eco-friendly jute bag.",
        price: 199,
        image: "images/jute.jpg"
    },

    {
        name: "Reusable Produce Bag",
        description: "Lightweight reusable bag for vegetables.",
        price: 99,
        image: "images/Produce-bags.jpeg"
    }

];


// ======================================
// 5. GENERATE PRODUCT CARDS USING LOOP
// ======================================

const productContainer =
    document.getElementById("product-container");

let cartCount = 0;

const cartDisplay = document.getElementById("cart-count");

const cartMessage = document.getElementById("cart-message");


products.forEach(function (product) {

    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `

        <img src="${product.image}"
             alt="${product.name}"
             loading="lazy">

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <p class="price">₹${product.price}</p>

        <button class="btn add-to-cart">
            Add to Cart
        </button>

    `;

    productContainer.appendChild(card);


    // Add to Cart functionality

    const addButton = card.querySelector(".add-to-cart");

    addButton.addEventListener("click", function () {

        cartCount++;

        cartDisplay.textContent = `Cart (${cartCount})`;

        cartMessage.textContent =
            `${product.name} added to your cart!`;

    });

});


// ======================================
// 6. CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Name validation

    if (name.length < 3) {

        formMessage.textContent =
            "Name must contain at least 3 characters.";

        return;

    }


    // Email validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        return;

    }


    // Message validation

    if (message.length < 10) {

        formMessage.textContent =
            "Message must contain at least 10 characters.";

        return;

    }


    formMessage.textContent =
        "Your enquiry is ready! Opening your email application...";


    // Prepare email

    const subject = encodeURIComponent("ECOLOOM Customer Enquiry");

    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    );

    window.open(
    `https://mail.google.com/mail/?view=cm&fs=1&to=aaishusrisurisetti@gmail.com&su=${subject}&body=${body}`,
    "_blank"
);
});


// ======================================
// 7. CONFIRM BEFORE OPENING EXTERNAL LINKS
// ======================================

const externalLinks = document.querySelectorAll(
    '.social-links a, .email-link a'
);

externalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const confirmation = confirm(
            "Do you want to continue to this external link?"
        );

        if (!confirmation) {

            event.preventDefault();

        }

    });

});


// ======================================
// 8. BACK TO TOP BUTTON
// ======================================

const backToTop = document.getElementById("back-to-top");


// Show button after scrolling 300px

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});


// Scroll to top when clicked

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ======================================
// 9. WELCOME ALERT
// ======================================

window.addEventListener("load", function () {

    alert("Welcome to ECOLOOM! 🌿 Weaving a Greener Tomorrow.");

});