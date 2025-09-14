// Display products
function displayProducts(productsArray) {
  const productsContainer = document.getElementById('products-container');
  productsContainer.innerHTML = '';
  
  productsArray.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'col-md-4 mb-4';
    productCard.innerHTML = `
      <div class="card product-card">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">${product.description}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="price">$${product.price.toFixed(2)}</span>
            <button class="btn btn-success add-to-cart" data-product-id="${product.id}">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
    productsContainer.appendChild(productCard);
  });
  
  // Reattach event listeners to new buttons
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      const productId = parseInt(this.getAttribute('data-product-id'));
      addToCart(productId);
      updateCartCount();
    });
  });
}

// Filter products by search term
function filterProducts(searchTerm) {
  return products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
}

// Sort products
function sortProducts(productsArray, sortBy) {
  switch(sortBy) {
    case 'name-asc':
      return productsArray.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return productsArray.sort((a, b) => b.name.localeCompare(a.name));
    case 'price-asc':
      return productsArray.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return productsArray.sort((a, b) => b.price - a.price);
    default:
      return productsArray;
  }
}

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
  // Display all products initially
  displayProducts(products);
  
  // Search functionality
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', function() {
    const searchTerm = this.value;
    const filteredProducts = filterProducts(searchTerm);
    displayProducts(filteredProducts);
  });
  
  // Sort functionality
  const sortSelect = document.getElementById('sort-select');
  sortSelect.addEventListener('change', function() {
    const sortBy = this.value;
    const searchTerm = searchInput.value;
    let productsToDisplay = searchTerm ? filterProducts(searchTerm) : [...products];
    productsToDisplay = sortProducts(productsToDisplay, sortBy);
    displayProducts(productsToDisplay);
  });
  
  // Update cart count on page load
  updateCartCount();
});