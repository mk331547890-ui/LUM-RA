
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // CAROUSEL BUTTONS
    // =========================================

    const jsButtons = document.querySelectorAll(".js-btn");

    jsButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            jsButtons.forEach(function (btn) {
                btn.classList.remove("active-btn");
            });

            this.classList.add("active-btn");

            alert(this.innerText.trim() + " clicked successfully! 💗");
        });

    });


    // =========================================
    // MAIN CONTENT BUTTONS
    // =========================================

    const infoButtons = document.querySelectorAll(".info-btn");

    const changingParagraphs =
        document.querySelectorAll(".changing-message p");

    changingParagraphs.forEach(function (paragraph) {
        paragraph.style.display = "none";
    });

    infoButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            infoButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            changingParagraphs.forEach(function (paragraph) {
                paragraph.style.display = "none";
            });

            const targetId = this.getAttribute("data-target");

            const targetParagraph =
                document.getElementById(targetId);

            if (targetParagraph) {
                targetParagraph.style.display = "block";
            }

        });

    });


    // =========================================
    // SIDEBAR BUTTONS
    // =========================================

    const sidebarButtons =
        document.querySelectorAll(".sidebar-btn");

    const sidebarMessage =
        document.getElementById("sidebarMessage");

    sidebarButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            sidebarButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            const message =
                this.getAttribute("data-message");

            if (sidebarMessage) {
                sidebarMessage.textContent = message;
            }

        });

    });


    // =========================================
    // ABOUT BUTTON
    // =========================================

    const aboutBtn =
        document.getElementById("aboutBtn");

    const aboutMessage =
        document.getElementById("aboutMessage");

    if (aboutBtn && aboutMessage) {

        aboutMessage.style.display = "none";

        aboutBtn.addEventListener("click", function () {

            this.classList.toggle("active");

            if (this.classList.contains("active")) {

                aboutMessage.style.display = "block";

                aboutMessage.textContent =
                    "✨ Our mission is to help beauty lovers explore makeup, skincare, beauty tips and new products in one beautiful place.";

            } else {

                aboutMessage.style.display = "none";

            }

        });

    }


    // =========================================
    // CONTACT FORM - MONGODB BACKEND
    // =========================================

    const contactForm =
        document.querySelector(".contact-form form");

    const contactBtn =
        document.getElementById("contactBtn");

    const contactMessage =
        document.getElementById("contactMessage");

    if (contactForm && contactBtn && contactMessage) {

        contactForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const textInputs =
                contactForm.querySelectorAll('input[type="text"]');

            const name =
                textInputs[0].value.trim();

            const subject =
                textInputs[1].value.trim();

            const email =
                contactForm.querySelector('input[type="email"]').value.trim();

            const message =
                contactForm.querySelector("textarea").value.trim();


            // Check all fields
            if (!name || !email || !subject || !message) {

                contactMessage.style.display = "block";

                contactMessage.textContent =
                    "⚠️ Please fill all fields.";

                return;
            }


            try {

                contactBtn.disabled = true;

                contactBtn.textContent = "Sending...";


                // Send data to backend
                const response = await fetch(
                    "http://localhost:5000/api/contact",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            name: name,
                            email: email,
                            subject: subject,
                            message: message
                        })
                    }
                );


                const data = await response.json();


                if (!response.ok) {
                    throw new Error(data.message || "Message could not be sent.");
                }


                // Success message
                contactMessage.style.display = "block";

                contactMessage.textContent =
                    "💌 Thank you " + name +
                    "! Your message has been saved successfully.";


                // Clear form
                contactForm.reset();


            } catch (error) {

                contactMessage.style.display = "block";

                contactMessage.textContent =
                    "⚠️ " + error.message;

            } finally {

                contactBtn.disabled = false;

                contactBtn.textContent = "Send Message ✨";

            }

        });

    }


    // =========================================
    // PRODUCT BUTTONS
    // =========================================

    const productButtons =
        document.querySelectorAll(".product-btn");

    const productMessageBox =
        document.getElementById("productMessageBox");

    const productMessage =
        document.getElementById("productMessage");

    const productTexts = [

        "💄 Luxury Makeup Set selected! Discover beautiful makeup essentials for elegant and confident looks.",

        "🌸 Glow Skincare Set selected! Explore gentle skincare essentials for your daily beauty routine.",

        "🎁 Premium Beauty Box selected! Discover a stylish collection of popular beauty essentials."

    ];

    if (
        productButtons.length > 0 &&
        productMessageBox &&
        productMessage
    ) {

        productMessageBox.style.display = "none";

        productButtons.forEach(function (button, index) {

            button.addEventListener("click", function () {

                productButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });

                this.classList.add("active");

                productMessage.textContent =
                    productTexts[index];

                productMessageBox.style.display = "block";

            });

        });

    }

});




// ======================================
// LOAD PRODUCTS FROM MONGODB
// ======================================

const productsContainer = document.getElementById("productsContainer");

if (productsContainer) {

    async function loadProducts() {

        try {

            productsContainer.innerHTML = `
                <div class="col-12 text-center">
                    <p>Loading products...</p>
                </div>
            `;

            const response = await fetch(
                "http://localhost:5000/api/products"
            );

            if (!response.ok) {
                throw new Error("Unable to load products.");
            }

            const products = await response.json();

            if (products.length === 0) {

                productsContainer.innerHTML = `
                    <div class="col-12 text-center">
                        <h4>No Products Available</h4>
                        <p>Please add products to the database.</p>
                    </div>
                `;

                return;
            }

            productsContainer.innerHTML = products.map(product => `
                <div class="col-md-4">

                    <div class="product-page-card">

                        <img
                            src="${escapeHTML(product.image)}"
                            alt="${escapeHTML(product.name)}"
                        >

                        <div class="product-card-body">

                            <span class="product-category">
                                ${escapeHTML(product.category)}
                            </span>

                            <h3>${escapeHTML(product.name)}</h3>

                            <p>
                                ${escapeHTML(product.description)}
                            </p>

                            <h4>$${Number(product.price).toFixed(2)}</h4>

                            <button
                                type="button"
                                class="product-btn"
                                data-product="${escapeHTML(product.name)}">
                                Shop Now
                            </button>

                        </div>

                    </div>

                </div>
            `).join("");

        } catch (error) {

            productsContainer.innerHTML = `
                <div class="col-12 text-center">
                    <p>⚠️ ${escapeHTML(error.message)}</p>
                </div>
            `;

            console.error("Products Error:", error);

        }
    }

    // Safely display product data
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    // Shop Now button event
    productsContainer.addEventListener("click", function(event) {

        const button = event.target.closest(".product-btn");

        if (!button) return;

        const productName = button.dataset.product;

        const messageBox = document.getElementById("productMessageBox");
        const message = document.getElementById("productMessage");

        if (messageBox && message) {

            messageBox.style.display = "block";

            message.textContent =
                "✨ " + productName + " selected successfully!";

        }

    });

    // Load products
    loadProducts();

}
