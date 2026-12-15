// Greeting based on current time
const greeting = document.getElementById("greeting");

if (greeting) {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "Good Morning!";
    } else if (hour < 17) {
        greeting.textContent = "Good Afternoon!";
    } else {
        greeting.textContent = "Good Evening!";
    }
}


// Display current year
const year = document.getElementById("current-year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// Dark mode toggle
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        themeToggle.textContent =
            document.body.classList.contains("dark") ? "☀️" : "🌙";
    });
}


// Product details
const products = [
    {
        name: "Organic Tomatoes",
        price: 60,
        image: "images/tomato.jpg"
    },
    {
        name: "Fresh Spinach",
        price: 30,
        image: "images/spinanch.jpg"
    },
    {
        name: "Organic Carrots",
        price: 50,
        image: "images/carrot.jpg"
    },
    {
        name: "Cotton Tote Bag",
        price: 149,
        image: "images/cotton-bag.jpg"
    },
    {
        name: "Jute Shopping Bag",
        price: 199,
        image: "images/jute.jpg"
    },
    {
        name: "Reusable Produce Bag",
        price: 99,
        image: "images/Produce-bags.jpeg"
    }
];


// Display product cards
const productContainer = document.getElementById("product-container");

let cartCount = 0;

if (productContainer) {

    products.forEach(function (product) {

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button class="btn add-cart">Add to Cart</button>
        `;

        const button = card.querySelector(".add-cart");

        button.addEventListener("click", function () {

            cartCount++;

            const cart = document.getElementById("cart-count");
            const message = document.getElementById("cart-message");

            if (cart) {
                cart.textContent = `Cart (${cartCount})`;
            }

            if (message) {
                message.textContent =
                    `${product.name} added to your cart!`;
            }
        });

        productContainer.appendChild(card);
    });
}


// Contact form validation
const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("form-message");

        if (name.length < 3) {
            formMessage.textContent = "Please enter a valid name.";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            formMessage.textContent = "Please enter a valid email address.";
            return;
        }

        if (message.length < 10) {
            formMessage.textContent =
                "Your message must contain at least 10 characters.";
            return;
        }

        formMessage.textContent = "Opening your email application...";

        const subject = encodeURIComponent("ECOLOOM Customer Enquiry");

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
        );

        const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=aaishusrisurisetti@gmail.com&su=${subject}&body=${body}`;
        window.location.href=gmailURL
    });
}


// Confirmation before opening external links
const externalLinks = document.querySelectorAll(
    ".social-links a, .email-link a"
);

externalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const confirmed = confirm(
            "Do you want to visit this external website?"
        );

        if (!confirmed) {
            event.preventDefault();
        }

    });
});


// Back to top button
const backToTop = document.getElementById("back-to-top");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// LAB 2: Alert demonstration
const welcomeAlert = document.getElementById("welcome-alert");

if (welcomeAlert) {
    welcomeAlert.addEventListener("click", function () {
        alert("Welcome to ECOLOOM! Thank you for choosing a greener lifestyle.");
    });
}


// LAB 2: Prompt demonstration
const visitorPrompt = document.getElementById("visitor-prompt");

if (visitorPrompt) {

    visitorPrompt.addEventListener("click", function () {

        const visitorName = prompt("Please enter your first name:");

        const visitorMessage = document.getElementById("visitor-message");

        if (visitorName === null) {
            visitorMessage.textContent = "You cancelled the prompt.";
        } else if (visitorName.trim() === "") {
            visitorMessage.textContent = "Please enter a valid name.";
        } else {
            visitorMessage.textContent =
                `Hello ${visitorName.trim()}! Welcome to ECOLOOM.`;
        }

    });
}


// LAB 2: Music On / Off control
const musicToggle = document.getElementById("music-toggle");
const natureAudio = document.getElementById("audio-nature");

if (musicToggle && natureAudio) {

    musicToggle.addEventListener("click", async function () {

        if (natureAudio.paused) {

            try {
                await natureAudio.play();

                musicToggle.innerHTML =
                    '<i class="fa-solid fa-pause"></i> Music Off';

            } catch (error) {

                alert("Please use the audio player's play button.");

            }

        } else {

            natureAudio.pause();

            musicToggle.innerHTML =
                '<i class="fa-solid fa-play"></i> Music On';

        }

    });

    natureAudio.addEventListener("ended", function () {
        musicToggle.innerHTML =
            '<i class="fa-solid fa-play"></i> Music On';
    });

}