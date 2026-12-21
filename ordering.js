
// ==================================
// TAVAMUNORA SHOPPING CART
// ==================================

const CART_KEY = "tavamunoraCart";

// Get saved cart items
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// Save cart items
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Format prices in Naira
function formatPrice(amount) {
    return "₦" + amount.toLocaleString("en-NG");
}

// Display cart items
function displayCart() {
    const cartItemsContainer = document.getElementById("cart-items");

    if (!cartItemsContainer) return;

    const cart = getCart();

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <h2>Your Cart Is Empty</h2>
                <p>You haven't added any meals yet.</p>
                <a href="menu.html">Explore Our Menu</a>
            </div>
        `;

        updateCartTotal();
        return;
    }

    cart.forEach((item, index) => {
        const itemElement = document.createElement("article");

        itemElement.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(item.price);

        const quantity = document.createElement("div");
        quantity.className = "cart-quantity";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "Decrease quantity");

        const quantityText = document.createElement("span");
        quantityText.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Increase quantity");

        decrease.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        increase.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        quantity.append(decrease, quantityText, increase);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-item";
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            removeItem(index);
        });

        info.append(name, price, quantity, remove);

        itemElement.append(image, info);

        cartItemsContainer.appendChild(itemElement);
    });

    updateCartTotal();
}

// Calculate cart total
function updateCartTotal() {
    const cart = getCart();

    const subtotal = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    const subtotalElement = document.getElementById("cart-subtotal");
    const totalElement = document.getElementById("cart-total");

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(subtotal);
    }
}

// Change food quantity
function changeQuantity(index, amount) {
    const cart = getCart();

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    displayCart();
}

// Remove food from cart
function removeItem(index) {
    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    displayCart();
}

// Checkout button
const checkoutButton = document.getElementById("checkout-button");

if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {

        const cart = getCart();

        if (cart.length === 0) {
            alert("Please add meals to your cart first.");
            return;
        }

        window.location.href = "checkout.html";
    });
}

// Load cart when page opens
displayCart();



// ==================================
// TAVAMUNORA CHECKOUT SYSTEM
// ==================================

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const checkoutForm = document.getElementById("checkout-form");

// Display selected meals at checkout
function displayCheckout() {

    if (!checkoutItems || !checkoutTotal) return;

    const cart = getCart();

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
        checkoutItems.textContent = "Your cart is empty.";
        checkoutTotal.textContent = formatPrice(0);
        return;
    }

    cart.forEach(item => {

        const itemRow = document.createElement("div");
        itemRow.className = "checkout-item";

        const itemName = document.createElement("span");
        itemName.textContent = `${item.name} × ${item.quantity}`;

        const itemPrice = document.createElement("strong");
        itemPrice.textContent = formatPrice(item.price * item.quantity);

        itemRow.append(itemName, itemPrice);

        checkoutItems.appendChild(itemRow);

    });

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    checkoutTotal.textContent = formatPrice(total);

}

// Handle order submission
if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const cart = getCart();

        if (cart.length === 0) {
            alert("Your cart is empty. Please add meals before checkout.");
            window.location.href = "menu.html";
            return;
        }

        const customerName = document.getElementById("customer-name").value.trim();
        const customerPhone = document.getElementById("customer-phone").value.trim();
        const customerEmail = document.getElementById("customer-email").value.trim();
        const deliveryAddress = document.getElementById("delivery-address").value.trim();

        const selectedPayment = document.querySelector(
            'input[name="payment"]:checked'
        );

        if (!selectedPayment) {
            alert("Please select a payment method.");
            return;
        }

        const paymentMethods = {
            card: "Debit / ATM Card (Demo)",
            transfer: "Bank Transfer (Demo)",
            delivery: "Payment on Delivery (Demo)"
        };

        const total = cart.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0);

        const order = {
            orderNumber: "TVM" + Date.now(),
            customerName,
            customerPhone,
            customerEmail,
            deliveryAddress,
            paymentMethod: paymentMethods[selectedPayment.value],
            items: cart,
            total,
            orderDate: new Date().toLocaleString()
        };

        localStorage.setItem(
            "tavamunoraLatestOrder",
            JSON.stringify(order)
        );

        window.location.href = "success.html";

    });

}

// Load checkout summary
displayCheckout();



// ==================================
// TAVAMUNORA ORDER SUCCESS DETAILS
// ==================================

const successOrderNumber = document.getElementById("success-order-number");

if (successOrderNumber) {

    const savedOrder = localStorage.getItem("tavamunoraLatestOrder");

    if (!savedOrder) {

        window.location.href = "menu.html";

    } else {

        const order = JSON.parse(savedOrder);

        document.getElementById("success-order-number").textContent =
            order.orderNumber;

        document.getElementById("success-customer").textContent =
            order.customerName;

        document.getElementById("success-payment").textContent =
            order.paymentMethod;

        document.getElementById("success-total").textContent =
            formatPrice(order.total);

        // Clear the shopping cart after successful demo submission
        localStorage.removeItem(CART_KEY);

    }

}



// ==================================
// ADD FOOD ITEMS TO SHOPPING CART
// ==================================

// ==================================
// ADD FOOD ITEMS TO SHOPPING CART
// ==================================

const menuCards = document.querySelectorAll(".menu-item");

menuCards.forEach((card) => {

    const info = card.querySelector(".menu-item-info");

    const foodName = card.querySelector("h3")?.textContent.trim();
    const foodImage = card.querySelector("img")?.getAttribute("src");
    const priceText = card.querySelector(".menu-price")?.textContent;

    if (!info || !foodName || !foodImage || !priceText) return;

    const foodPrice = Number(priceText.replace(/[^\d]/g, ""));

    if (!Number.isFinite(foodPrice) || foodPrice <= 0) return;

    const button = document.createElement("button");

    button.type = "button";
    button.className = "add-to-cart-btn";
    button.textContent = "Add to Cart";

    button.addEventListener("click", () => {

        const cart = getCart();

        const existingItem = cart.find(item => item.name === foodName);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: foodName,
                price: foodPrice,
                image: foodImage,
                quantity: 1
            });
        }

        saveCart(cart);

        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = "Add to Cart";
        }, 1200);

    });

    info.appendChild(button);

});