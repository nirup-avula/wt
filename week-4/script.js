// Get cart from localStorage or create empty array
function getCart() {
    var cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
}

// Add item to cart
function addToCart(name, price) {
    var cart = getCart();
    cart.push({ name: name, price: price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart");
}

// Display cart items
function displayCart() {
    var cart = getCart();
    var cartDiv = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    var total = 0;
    var html = "<h3>Cart Items</h3><ul>";

    for (var i = 0; i < cart.length; i++) {
        html += "<li>" + cart[i].name + " - ₹" + cart[i].price + "</li>";
        total += cart[i].price;
    }

    html += "</ul>";
    html += "<p><strong>Total: ₹" + total + "</strong></p>";

    cartDiv.innerHTML = html;
}
