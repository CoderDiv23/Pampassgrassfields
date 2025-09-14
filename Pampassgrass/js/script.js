// Product data
const products = [
  {
    id: 1,
    name: "Classic Pampass Grass Bouquet",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1601908914501-0a6c50e0bc42?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description: "Elegant natural dried grass arrangement perfect for any room."
  },
  {
    id: 2,
    name: "Ceramic Decorative Vase",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description: "Handcrafted ceramic vase with minimalist design."
  },
  {
    id: 3,
    name: "Macrame Hanging Planter",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1608008204302-116200866d01?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description: "Beautiful handwoven planter for your indoor plants."
  },
  {
    id: 4,
    name: "Pampass Grass Centerpiece",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1607082951283-0b5c0f7a5d0d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description: "Stunning centerpiece for dining tables and special occasions."
  },
  {
    id: 5,
    name: "Dried Flower Wall Arrangement",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1607083206893-9b0a3d0c0b1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description: "Beautiful dried botanical arrangement for wall decoration."
  },
  {
    id: 6,
    name: "Natural Reed Diffuser",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1607083206790-0b5d4b4c5b4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description: "Eco-friendly reed diffuser with natural essential oils."
  }
];

// Initialize cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count
function updateCartCount() {
  const cartCount = document.getElementById('cart-count');
  if (cartCount) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
  }
}

// Add to cart function
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }
  
  // Save to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));
  
  // Update cart count
  updateCartCount();
  
  // Show confirmation
  alert(`${product.name} added to cart!`);
}

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
  // Add to cart buttons
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      const productId = parseInt(this.getAttribute('data-product-id'));
      addToCart(productId);
    });
  });
  
  // Update cart count on page load
  updateCartCount();
});