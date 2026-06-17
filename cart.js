// Get the cart count element
const cartCount = document.getElementById('cart-count');

// Initialize cart from localStorage or as an empty array
let cart = JSON.parse(localStorage.getItem('cart')) || [];
updateCartCount();

// Function to add an item to the cart
function addToCart(productId) {
  // Check if the product is already in the cart
  const existingProduct = cart.find(item => item.id === productId);
  
  if (existingProduct) {
    // Increase quantity if product is already in cart
    existingProduct.quantity += 1;
  } else {
    // Add new product to cart with a quantity of 1
    cart.push({ id: productId, quantity: 1 });
  }

  // Save the updated cart to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));

  // Update the cart count display
  updateCartCount();

  // Confirmation message
  alert('Item added to cart!');
}

// Function to update the cart count display
function updateCartCount() {
  // Calculate total items in the cart
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = totalItems;
}