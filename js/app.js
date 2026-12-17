/* Creation of three product objects */
const products = [
    {
        name: "Laptop",
        price: 850,
        image_url: "images/laptop.jpg"
    },
    {
        name: "Smartphone",
        price: 450,
        image_url: "images/phone.jpg"
    },
    {
        name: "Headphones",
        price: 80,
        image_url: "images/headphones.jpg"
    }
];

/* Displaying my products on the home page */
document.getElementById("products").innerHTML =
    products.map((product, index) => `
        <div class="card">
            <img src="${product.image_url}" alt="${product.name}">
            <h2>${product.name}</h2>
            <p>$${product.price}</p>
            <button onclick="addToCart(${index})">
                Add to Cart
            </button>
        </div>
    `).join("");

/* Adding my selected product to the cart cookie */
function addToCart(index) {

    // Retrieve the existing cart from cookies or initialize an empty array
    const cart = JSON.parse(Cookies.get("cart") || "[]");

    cart.push(products[index]);

    Cookies.set("cart", JSON.stringify(cart), { expires: 7 });

    document.getElementById("message").textContent =
        products[index].name + " added to cart!";
}
