// JavaScript to handle adding to cart and cart updates
let cart = [];
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotal = document.getElementById('cartTotal');
const checkoutButton = document.getElementById('checkoutButton');

// Function to update the cart display
function updateCart() {
    cartCount.textContent = cart.length;
    cartTotal.textContent = cart.reduce((total, item) => total + item.price, 0).toFixed(2);
    
    // Update cart items list
    cartItemsList.innerHTML = '';
    cart.forEach(item => {
        const listItem = document.createElement('li');
        listItem.textContent = $ { item.name}- $$ {item.price.toFixed(2)};
        cartItemsList.appendChild(listItem);
    });
}