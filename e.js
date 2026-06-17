document.addEventListener('DOMContentLoaded', () => {
    const productsDiv = document.getElementById('products');
    const addProductForm = document.getElementById('addProductForm');
  
    // Fetch and display products
    async function loadProducts() {
      const response = await fetch('/products');
      const products = await response.json();
      productsDiv.innerHTML = '';
      products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.innerHTML = `<strong>${product.name}</strong> - $${product.price} 
        <button onclick="addToCart('${product.id}')">Add to Cart</button>`;
        productsDiv.appendChild(productDiv);
      });
    }
  
    // Add product event
    addProductForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const name = document.getElementById('name').value;
      const price = document.getElementById('price').value;
      
      await fetch('/add-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price })
      });
      
      loadProducts();
    });
  
    // Add to cart (mock function)
    window.addToCart = (productId) => {
      alert(Added product ${productId} to cart);
    };
  
    loadProducts();
  });