document.addEventListener("DOMContentLoaded", () => {

    // Cart storage
    const cart = new Map();

    const cartItems = document.getElementById("cartItems");
    const subtotalElement = document.getElementById("subtotal");
    const gstElement = document.getElementById("gst");
    const totalElement = document.getElementById("grandTotal");

    const clearCartButton = document.getElementById("clearCart");
    const backToTop = document.getElementById("backToTop");

    // Format price in rupees
    const money = (value) => `₹${value.toFixed(2)}`;

    // Display cart and calculate billing
    function renderCart() {

        cartItems.innerHTML = "";

        let subtotal = 0;

        if (cart.size === 0) {

            cartItems.innerHTML =
                '<p class="empty-cart">Your cart is empty.</p>';

        } else {

            cart.forEach((item, name) => {

                const lineTotal = item.price * item.quantity;

                subtotal += lineTotal;

                const row = document.createElement("div");

                row.className = "cart-item";

                row.innerHTML = `
                    <span class="cart-item-name"></span>

                    <span class="cart-item-price">
                        ${money(lineTotal)}
                    </span>

                    <div class="cart-item-controls">

                        <button
                            type="button"
                            class="quantity-decrease"
                            aria-label="Decrease quantity">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            type="button"
                            class="quantity-increase"
                            aria-label="Increase quantity">
                            +
                        </button>

                        <button
                            type="button"
                            class="quantity-remove"
                            aria-label="Remove item">
                            ×
                        </button>

                    </div>
                `;

                row.querySelector(".cart-item-name").textContent = name;

                // Decrease quantity
                row.querySelector(".quantity-decrease")
                    .addEventListener("click", () => {
                        changeQuantity(name, -1);
                    });

                // Increase quantity
                row.querySelector(".quantity-increase")
                    .addEventListener("click", () => {
                        changeQuantity(name, 1);
                    });

                // Remove item
                row.querySelector(".quantity-remove")
                    .addEventListener("click", () => {
                        cart.delete(name);
                        renderCart();
                    });

                cartItems.appendChild(row);

            });

        }

        // Calculate 5% GST
        const gst = subtotal * 0.05;

        const grandTotal = subtotal + gst;

        subtotalElement.textContent = money(subtotal);
        gstElement.textContent = money(gst);
        totalElement.textContent = money(grandTotal);

    }

    // Change product quantity
    function changeQuantity(name, amount) {

        const item = cart.get(name);

        if (!item) {
            return;
        }

        item.quantity += amount;

        if (item.quantity <= 0) {
            cart.delete(name);
        }

        renderCart();

    }

    // Add products to cart
    document.querySelectorAll(".add-to-cart").forEach((button) => {

        button.addEventListener("click", () => {

            const name = button.dataset.name;
            const price = Number(button.dataset.price);

            if (!name || !Number.isFinite(price)) {
                return;
            }

            const existing = cart.get(name);

            if (existing) {

                existing.quantity += 1;

            } else {

                cart.set(name, {
                    price: price,
                    quantity: 1
                });

            }

            renderCart();

        });

    });

    // Clear cart
    clearCartButton.addEventListener("click", () => {

        cart.clear();

        renderCart();

    });

    // Smooth scrolling for navigation and menu categories
    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.replaceState(null, "", targetId);

        });

    });

    // Back-to-top button and active navigation
    window.addEventListener("scroll", () => {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 450
        );

        const sections = [
            "home",
            "about",
            "menu",
            "bakery-gallery",
            "contact"
        ];

        let current = "";

        sections.forEach((id) => {

            const section = document.getElementById(id);

            if (
                section &&
                window.scrollY >= section.offsetTop - 160
            ) {

                current = id;

            }

        });

        document.querySelectorAll(".main-nav a").forEach((link) => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${current}`
            );

        });

    });

    // Back-to-top click
    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // Contact form
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        document.getElementById("formMessage").textContent =
            "Thank you! Your message has been prepared. Please connect this form to an email service to receive submissions.";

        contactForm.reset();

    });

    // Initial cart display
    renderCart();

});