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
        listItem.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        cartItemsList.appendChild(listItem);
    });
}

// Toggle cart sidebar
cartIcon.addEventListener('click', () => {
    cartSidebar.style.display = cartSidebar.style.display === 'block' ? 'none' : 'block';
});

// Add to Cart function
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const productElement = this.closest('.product');
        const productId = productElement.getAttribute('data-id');
        const productName = productElement.querySelector('h3').textContent;
        const productPrice = parseFloat(productElement.querySelector('p').textContent.replace('$', ''));

        // Add product to cart
        cart.push({ id: productId, name: productName, price: productPrice });
        updateCart();
    });
});

// Checkout Button (For now, just clear the cart and update the UI)
checkoutButton.addEventListener('click', () => {
    alert("Proceeding to checkout!");
    cart = [];
    updateCart();
});


