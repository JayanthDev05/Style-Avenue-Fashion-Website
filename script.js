
// Get HTML Elements

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const products = document.querySelectorAll(".product-card");

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

let cart = [];


// 1. Product Search

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    products.forEach(function (product) {

        const productName = product.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});


// 2. Category Filter

categoryFilter.addEventListener("change", function () {

    const selectedCategory = categoryFilter.value;

    products.forEach(function (product) {

        const productCategory = product.dataset.category;

        if (selectedCategory === "all" || selectedCategory === productCategory) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});


// 3. Add to Cart

const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productName = button.dataset.name;
        const productPrice = Number(button.dataset.price);

        const existingProduct = cart.find(function (item) {
            return item.name === productName;
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
        }

        updateCart();

        alert(productName + " added to cart!");

    });

});


// 4. Update Shopping Cart

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    }

    cart.forEach(function (item) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <p>${item.name}</p>
            <p>₹${item.price} × ${item.quantity}</p>
            <button onclick="changeQuantity('${item.name}', -1)">-</button>
            <button onclick="changeQuantity('${item.name}', 1)">+</button>
            <button onclick="removeItem('${item.name}')">Remove</button>
        `;

        cartItems.appendChild(cartItem);

    });

    cartCount.textContent = count;
    cartTotal.textContent = total;

}


// 5. Increase / Decrease Quantity

function changeQuantity(productName, change) {

    const item = cart.find(function (product) {
        return product.name === productName;
    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(productName);
        return;
    }

    updateCart();

}


// 6. Remove Product

function removeItem(productName) {

    cart = cart.filter(function (item) {
        return item.name !== productName;
    });

    updateCart();

}
