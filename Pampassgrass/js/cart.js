// Display cart items
function displayCartItems() {
  const cartItemsContainer = document.getElementById('cart-items-container');
  const subtotalElement = document.getElementById('subtotal');
  const shippingElement = document.getElementById('shipping');
  const taxElement = document.getElementById('tax');
  const totalElement = document.getElementById('total');
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="text-center py-5">
        <h4>Your cart is empty</h4>
        <p>Add some beautiful items to your cart</p>
        <a href="products.html" class="btn btn-success">Continue Shopping</a>
      </div>
    `;
    subtotalElement.textContent = '$0.00';
    shippingElement.textContent = '$0.00';
    taxElement.textContent = '$0.00';
    totalElement.textContent = '$0.00';
    return;
  }
  
  let cartHTML = '';
  let subtotal = 0;
  
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    
    cartHTML += `
      <div class="card mb-3 product-card">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="${item.image}" class="img-fluid rounded-start" alt="${item.name}" style="height: 100%; object-fit: cover;">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">${item.name}</h5>
              <p class="card-text price">$${item.price.toFixed(2)}</p>
              
              <div class="d-flex align-items-center">
                <button class="btn btn-outline-secondary btn-sm decrease-qty" data-product-id="${item.id}">-</button>
                <span class="mx-3 quantity" id="qty-${item.id}">${item.quantity}</span>
                <button class="btn btn-outline-secondary btn-sm increase-qty" data-product-id="${item.id}">+</button>
                <button class="btn btn-danger btn-sm ms-3 remove-item" data-product-id="${item.id}">Remove</button>
              </div>
              
              <div class="mt-3">
                <strong>Total: $<span class="item-total" id="item-total-${item.id}">${itemTotal.toFixed(2)}</span></strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  
  cartItemsContainer.innerHTML = cartHTML;
  
  // Calculate and display totals
  const shipping = subtotal > 0 && subtotal < 50 ? 5.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  
  subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
  shippingElement.textContent = `$${shipping.toFixed(2)}`;
  taxElement.textContent = `$${tax.toFixed(2)}`;
  totalElement.textContent = `$${total.toFixed(2)}`;
  
  // Attach event listeners
  document.querySelectorAll('.decrease-qty').forEach(button => {
    button.addEventListener('click', function() {
      const productId = parseInt(this.getAttribute('data-product-id'));
      updateQuantity(productId, -1);
    });
  });
  
  document.querySelectorAll('.increase-qty').forEach(button => {
    button.addEventListener('click', function() {
      const productId = parseInt(this.getAttribute('data-product-id'));
      updateQuantity(productId, 1);
    });
  });
  
  document.querySelectorAll('.remove-item').forEach(button => {
    button.addEventListener('click', function() {
      const productId = parseInt(this.getAttribute('data-product-id'));
      removeItem(productId);
    });
  });
}

// Update item quantity
function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;
  
  item.quantity += change;
  
  // Remove item if quantity is 0 or less
  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== productId);
  }
  
  // Save to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));
  
  // Update cart count
  updateCartCount();
  
  // Redisplay cart
  displayCartItems();
}

// Remove item from cart
function removeItem(productId) {
  cart = cart.filter(item => item.id !== productId);
  
  // Save to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));
  
  // Update cart count
  updateCartCount();
  
  // Redisplay cart
  displayCartItems();
}

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
  displayCartItems();
  updateCartCount();
});