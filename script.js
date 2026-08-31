const WHATSAPP_NUMBER = "923443752786";

const products = {
    noir: {
        name: "Laiba Noir",
        category: "Men's Perfume",
        price: 3999,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
        description: "Laiba Noir is an elegant and sophisticated fragrance created for the modern man. Its rich and captivating aroma creates a powerful impression that lasts throughout the day.",
        notes: {
            top: "Bergamot, Lemon & Apple",
            heart: "Lavender & Jasmine",
            base: "Oud, Amber & Musk"
        }
    },

    rose: {
        name: "Laiba Rose",
        category: "Women's Perfume",
        price: 4499,
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80",
        description: "Laiba Rose is a beautiful and elegant fragrance created for women who love soft, romantic and luxurious scents.",
        notes: {
            top: "Rose, Bergamot & Pear",
            heart: "Jasmine, Peony & Lily",
            base: "Musk, Vanilla & Amber"
        }
    },

    oud: {
        name: "Laiba Oud",
        category: "Unisex Perfume",
        price: 4999,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
        description: "Laiba Oud is a luxurious unisex fragrance with a deep and warm character. Perfect for those who want a bold and memorable signature scent.",
        notes: {
            top: "Saffron, Bergamot & Lemon",
            heart: "Rose, Jasmine & Oud",
            base: "Oud, Amber, Musk & Sandalwood"
        }
    }
};

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("laibaCart")) || [];
} catch (error) {
    cart = [];
}

function saveCart() {
    localStorage.setItem("laibaCart", JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    if (!cartCount) {
        return;
    }

    const totalItems = cart.reduce(function(total, product) {
        return total + Number(product.quantity || 0);
    }, 0);

    cartCount.textContent = totalItems;
}

function showCartMessage(message) {
    const oldMessage = document.querySelector(".cart-message");

    if (oldMessage) {
        oldMessage.remove();
    }

    const messageBox = document.createElement("div");

    messageBox.className = "cart-message";
    messageBox.textContent = message;

    document.body.appendChild(messageBox);

    setTimeout(function() {
        messageBox.classList.add("hide");
    }, 1800);

    setTimeout(function() {
        messageBox.remove();
    }, 2300);
}

function addToCart(name, price, image, quantity = 1) {
    quantity = Number(quantity);

    if (quantity < 1) {
        quantity = 1;
    }

    const existingProduct = cart.find(function(product) {
        return product.name === name;
    });

    if (existingProduct) {
        existingProduct.quantity =
            Number(existingProduct.quantity) + quantity;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            image: image,
            quantity: quantity
        });
    }

    saveCart();
    updateCartCount();

    showCartMessage(name + " added to cart!");
}

function increaseQuantity(index) {
    if (!cart[index]) {
        return;
    }

    cart[index].quantity =
        Number(cart[index].quantity) + 1;

    saveCart();
    updateCartCount();
    displayCart();
}

function decreaseQuantity(index) {
    if (!cart[index]) {
        return;
    }

    if (Number(cart[index].quantity) > 1) {
        cart[index].quantity =
            Number(cart[index].quantity) - 1;
    } else {
        cart.splice(index, 1);
    }

    saveCart();
    updateCartCount();
    displayCart();
}

function removeFromCart(index) {
    if (!cart[index]) {
        return;
    }

    cart.splice(index, 1);

    saveCart();
    updateCartCount();
    displayCart();
}

function openCart() {
    const cartSection =
        document.getElementById("cart-section");

    if (!cartSection) {
        return;
    }

    cartSection.classList.add("show");

    displayCart();
}

function closeCart() {
    const cartSection =
        document.getElementById("cart-section");

    if (!cartSection) {
        return;
    }

    cartSection.classList.remove("show");
}

function displayCart() {
    const cartItems =
        document.getElementById("cart-items");

    const cartTotal =
        document.getElementById("cart-total");

    if (!cartItems || !cartTotal) {
        return;
    }

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your Cart Is Empty</h3>
                <p>Add some beautiful fragrances to your cart.</p>
            </div>
        `;

        cartTotal.textContent = "Rs. 0";

        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(product, index) {
        const price = Number(product.price);
        const quantity = Number(product.quantity);
        const productTotal = price * quantity;

        total += productTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="cart-item-info">

                    <h3>
                        ${product.name}
                    </h3>

                    <p>
                        Rs. ${price.toLocaleString()}
                    </p>

                    <div class="quantity">

                        <button
                            type="button"
                            onclick="decreaseQuantity(${index})"
                        >
                            −
                        </button>

                        <span>
                            ${quantity}
                        </span>

                        <button
                            type="button"
                            onclick="increaseQuantity(${index})"
                        >
                            +
                        </button>

                    </div>

                    <button
                        type="button"
                        class="remove-btn"
                        onclick="removeFromCart(${index})"
                    >
                        REMOVE
                    </button>

                </div>

            </div>
        `;
    });

    cartTotal.textContent =
        "Rs. " + total.toLocaleString();
}

function openProduct(productId) {
    const product = products[productId];

    if (!product) {
        console.error("Product not found:", productId);
        return;
    }

    localStorage.setItem(
        "selectedProduct",
        productId
    );

    window.location.href = "product.html";
}

function getCurrentProduct() {
    const productId =
        localStorage.getItem("selectedProduct") || "noir";

    return products[productId] || products.noir;
}

function loadProductDetail() {
    const nameElement =
        document.getElementById("product-name");

    if (!nameElement) {
        return;
    }

    const product = getCurrentProduct();

    const imageElement =
        document.getElementById("product-image");

    const categoryElement =
        document.getElementById("product-category");

    const priceElement =
        document.getElementById("product-price");

    const descriptionElement =
        document.querySelector(".product-description");

    const notesElement =
        document.querySelector(".product-notes");

    if (imageElement) {
        imageElement.src = product.image;
        imageElement.alt = product.name;
    }

    nameElement.textContent = product.name;

    if (categoryElement) {
        categoryElement.textContent = product.category;
    }

    if (priceElement) {
        priceElement.textContent =
            "Rs. " + product.price.toLocaleString();
    }

    if (descriptionElement) {
        descriptionElement.textContent =
            product.description;
    }

    if (notesElement) {
        notesElement.innerHTML = `
            <h3>
                Fragrance Notes
            </h3>

            <p>
                Top Notes:
                ${product.notes.top}
            </p>

            <p>
                Heart Notes:
                ${product.notes.heart}
            </p>

            <p>
                Base Notes:
                ${product.notes.base}
            </p>
        `;
    }

    const quantityElement =
        document.getElementById("product-quantity");

    if (quantityElement) {
        quantityElement.textContent = "1";
    }
}

function changeProductQuantity(amount) {
    const quantityElement =
        document.getElementById("product-quantity");

    if (!quantityElement) {
        return;
    }

    let quantity =
        Number(quantityElement.textContent) || 1;

    quantity += Number(amount);

    if (quantity < 1) {
        quantity = 1;
    }

    quantityElement.textContent = quantity;
}

function addCurrentProductToCart() {
    const product = getCurrentProduct();

    const quantityElement =
        document.getElementById("product-quantity");

    let quantity = 1;

    if (quantityElement) {
        quantity =
            Number(quantityElement.textContent) || 1;
    }

    addToCart(
        product.name,
        product.price,
        product.image,
        quantity
    );
}

function buyCurrentProduct() {
    const product = getCurrentProduct();

    const quantityElement =
        document.getElementById("product-quantity");

    let quantity = 1;

    if (quantityElement) {
        quantity =
            Number(quantityElement.textContent) || 1;
    }

    addToCart(
        product.name,
        product.price,
        product.image,
        quantity
    );

    openCheckout();
}

function openCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const checkoutSection =
        document.getElementById("checkout-section");

    if (!checkoutSection) {
        alert("Checkout section is missing.");
        return;
    }

    closeCart();

    displayCheckout();

    checkoutSection.classList.add("show");
}

function closeCheckout() {
    const checkoutSection =
        document.getElementById("checkout-section");

    if (!checkoutSection) {
        return;
    }

    checkoutSection.classList.remove("show");
}

function displayCheckout() {
    const checkoutItems =
        document.getElementById("checkout-items");

    const checkoutTotal =
        document.getElementById("checkout-total");

    if (!checkoutItems || !checkoutTotal) {
        return;
    }

    checkoutItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(product) {
        const productTotal =
            Number(product.price) *
            Number(product.quantity);

        total += productTotal;

        checkoutItems.innerHTML += `
            <div class="checkout-product">

                <span>
                    ${product.name} × ${product.quantity}
                </span>

                <strong>
                    Rs. ${productTotal.toLocaleString()}
                </strong>

            </div>
        `;
    });

    checkoutTotal.textContent =
        "Rs. " + total.toLocaleString();
}

function sendWhatsAppOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const nameInput =
        document.getElementById("customer-name");

    const phoneInput =
        document.getElementById("customer-phone");

    const addressInput =
        document.getElementById("customer-address");

    const paymentInput =
        document.getElementById("payment-method");

    if (
        !nameInput ||
        !phoneInput ||
        !addressInput ||
        !paymentInput
    ) {
        alert("Please check your checkout form.");
        return;
    }

    const name =
        nameInput.value.trim();

    const phone =
        phoneInput.value.trim();

    const address =
        addressInput.value.trim();

    const payment =
        paymentInput.value;

    if (!name || !phone || !address) {
        alert("Please fill all customer details.");
        return;
    }

    let total = 0;
    let productsText = "";

    cart.forEach(function(product) {
        const productTotal =
            Number(product.price) *
            Number(product.quantity);

        total += productTotal;

        productsText +=
            `${product.name} x ${product.quantity} - Rs. ${productTotal.toLocaleString()}\n`;
    });

    const message =
`*LAIBA RAAZ PERFUMES - NEW ORDER*

*Customer Details*

Name: ${name}
Phone: ${phone}
Address: ${address}

*Order Details*

${productsText}
*Total: Rs. ${total.toLocaleString()}*

Payment: ${payment}

Thank you for ordering from LAIBA RAAZ PERFUMES.`;

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(
        whatsappURL,
        "_blank"
    );

    cart = [];

    saveCart();
    updateCartCount();
    closeCheckout();
}

document.addEventListener("click", function(event) {

    const cartSection =
        document.getElementById("cart-section");

    const checkoutSection =
        document.getElementById("checkout-section");

    if (
        cartSection &&
        event.target === cartSection
    ) {
        closeCart();
    }

    if (
        checkoutSection &&
        event.target === checkoutSection
    ) {
        closeCheckout();
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeCart();
        closeCheckout();
        closeMobileMenu();
    }

});


// ==========================================
// MOBILE NAVBAR
// ==========================================

function toggleMobileMenu() {

    const mobileNav =
        document.getElementById("mobile-nav");

    const menuButton =
        document.querySelector(".menu-btn");

    if (!mobileNav) {
        return;
    }

    mobileNav.classList.toggle("mobile-open");

    if (mobileNav.classList.contains("mobile-open")) {

        if (menuButton) {
            menuButton.textContent = "✕";
            menuButton.setAttribute(
                "aria-label",
                "Close Menu"
            );
        }

    } else {

        if (menuButton) {
            menuButton.textContent = "☰";
            menuButton.setAttribute(
                "aria-label",
                "Open Menu"
            );
        }

    }

}

function closeMobileMenu() {

    const mobileNav =
        document.getElementById("mobile-nav");

    const menuButton =
        document.querySelector(".menu-btn");

    if (!mobileNav) {
        return;
    }

    mobileNav.classList.remove("mobile-open");

    if (menuButton) {
        menuButton.textContent = "☰";
        menuButton.setAttribute(
            "aria-label",
            "Open Menu"
        );
    }

}


// ==========================================
// MOBILE NAV LINK CLICK
// ==========================================

document.addEventListener("click", function(event) {

    const clickedLink =
        event.target.closest("#mobile-nav a");

    if (!clickedLink) {
        return;
    }

    closeMobileMenu();

});


// ==========================================
// PAGE LOAD
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();

    loadProductDetail();

    const checkoutForm =
        document.getElementById("checkout-form");

    if (checkoutForm) {

        checkoutForm.addEventListener(
            "submit",
            sendWhatsAppOrder
        );

    }

});