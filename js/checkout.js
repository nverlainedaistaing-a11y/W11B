/* Reading the cookie and displaying my cart */
function displayCart() {
    const cart = JSON.parse(Cookies.get("cart") || "[]");

    document.getElementById("cart").innerHTML =
        cart.map((product, index) => `
            <div class="card">
                <img src="${product.image_url}" alt="${product.name}">
                <h2>${product.name}</h2>
                <p>$${product.price}</p>
                <button onclick="deleteProduct(${index})">
                    Delete
                </button>
            </div>
        `).join("") || "Your cart is empty.";

    /* Calculating the total price */
    const total = cart.reduce((sum, product) => sum + product.price, 0);

    document.getElementById("total").textContent =
        "Total: $" + total;
}

/* BONUS: Deleting one product from my cart */
function deleteProduct(index) {
    const cart = JSON.parse(Cookies.get("cart") || "[]");

    cart.splice(index, 1);

    Cookies.set("cart", JSON.stringify(cart), { expires: 7 });

    displayCart();
}

/* BONUS: Clearing all products from my cart */
function clearCart() {
    Cookies.remove("cart");
    displayCart();
}

displayCart();
