
// =====================================
// TINY CUSTOMS - SHOPPING CART
// =====================================

let cart = [];
// Beautiful notification
function showNotification(name) {

    const notification = document.getElementById("cart-notification");

    notification.innerHTML = `
        <span class="notification-icon">♡</span>
        <div>
            <strong>Added to your cart!</strong>
            <p>${name} has been added successfully.</p>
        </div>
    `;

    notification.classList.add("show");

    clearTimeout(window.notificationTimer);

    window.notificationTimer = setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}
try {
    cart = JSON.parse(localStorage.getItem("tinyCustomsCart")) || [];
} catch (error) {
    cart = [];
}

// Add product
function addToCart(name, price) {

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();

    showNotification(name);
}
// Save cart
function saveCart() {
    localStorage.setItem("tinyCustomsCart", JSON.stringify(cart));
    displayCart();
}

// Display cart
function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;
    });

    if (cartCount) {
        cartCount.textContent = count;
    }

    if (!cartItems || !totalElement) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is waiting for some love! ♡</p>';
    }

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div class="cart-product-details">
                <h4>${item.name}</h4>
                <p>₹${item.price} × ${item.quantity}</p>
                <p class="subtotal">Subtotal: ₹${subtotal}</p>
            </div>

            <div class="quantity-controls">
                <button onclick="changeQuantity(${index}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button class="remove-item" onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;

        cartItems.appendChild(cartItem);
    });

    totalElement.textContent = "₹" + total;
}

// Change quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
}

// Remove product
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

// WhatsApp checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty! Add something lovely first. ♡");
        return;
    }

    const phoneNumber = "919901998184";

    let message = "Hello Tiny Customs! ♡\n\nI would like to order:\n\n";

    let total = 0;

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        message += item.name +
            " - Quantity: " + item.quantity +
            " - ₹" + subtotal + "\n";

        total += subtotal;
    });

    message += "\nTotal: ₹" + total;
    message += "\n\nPlease confirm availability and order details. Thank you!";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}

// Load cart when page opens
document.addEventListener("DOMContentLoaded", function() {
    displayCart();
});
