// Display order summary
function displayOrderSummary() {
  const orderSummaryContainer = document.getElementById('order-summary');
  const subtotalElement = document.getElementById('subtotal');
  const shippingElement = document.getElementById('shipping');
  const taxElement = document.getElementById('tax');
  const totalElement = document.getElementById('total');
  
  if (cart.length === 0) {
    orderSummaryContainer.innerHTML = `
      <div class="text-center py-3">
        <p>Your cart is empty</p>
        <a href="products.html" class="btn btn-success">Continue Shopping</a>
      </div>
    `;
    subtotalElement.textContent = '$0.00';
    shippingElement.textContent = '$0.00';
    taxElement.textContent = '$0.00';
    totalElement.textContent = '$0.00';
    return;
  }
  
  let orderHTML = '';
  let subtotal = 0;
  
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    
    orderHTML += `
      <div class="d-flex justify-content-between mb-2">
        <div>
          <strong>${item.name}</strong>
          <div>Quantity: ${item.quantity}</div>
        </div>
        <div>$${itemTotal.toFixed(2)}</div>
      </div>
    `;
  });
  
  orderSummaryContainer.innerHTML = orderHTML;
  
  // Calculate and display totals
  const shipping = subtotal > 0 && subtotal < 50 ? 5.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  
  subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
  shippingElement.textContent = `$${shipping.toFixed(2)}`;
  taxElement.textContent = `$${tax.toFixed(2)}`;
  totalElement.textContent = `$${total.toFixed(2)}`;
  
  // Initialize payment buttons after order summary is displayed
  initializePaymentButtons();
}

// Place order function
function placeOrder(paymentMethod = 'card') {
  // In a real application, you would send the order data to a server here
  // For this demo, we'll just show a confirmation modal
  
  // Generate a random order ID
  const orderId = 'ORD-' + Math.floor(Math.random() * 1000000);
  
  // Display order ID in modal
  document.getElementById('order-id').textContent = orderId;
  
  // Show confirmation modal
  const modal = new bootstrap.Modal(document.getElementById('confirmationModal'));
  modal.show();
  
  // Clear cart
  cart = [];
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

// Handle alternative payment methods
function handleAlternativePayment(paymentMethod) {
  const totalAmount = parseFloat(document.getElementById('total').textContent.replace('$', ''));
  
  switch(paymentMethod) {
    case 'apple':
      initializeApplePay(totalAmount);
      break;
    default:
      alert(`Processing payment with ${paymentMethod}. In a real application, this would redirect to the ${paymentMethod} payment portal.`);
      placeOrder(paymentMethod);
  }
}

// Initialize Apple Pay payment
function initializeApplePay(amount) {
  // In a real implementation, you would use the Apple Pay JS API
  // For this demo, we'll simulate the Apple Pay payment process
  alert(`Initializing Apple Pay for $${amount}. In a real application, this would open the Apple Pay payment sheet.`);
  placeOrder('apple');
}

// Initialize Google Pay payment
function initializeGooglePay(amount) {
  // In a real implementation, you would use the Google Pay API
  // For this demo, we'll simulate the Google Pay payment process
  alert(`Initializing Google Pay for $${amount}. In a real application, this would open the Google Pay payment sheet.`);
  placeOrder('google');
}

// Initialize payment buttons
function initializePaymentButtons() {
  const totalAmount = parseFloat(document.getElementById('total').textContent.replace('$', ''));
  
  // Initialize PayPal button if PayPal SDK is loaded
  if (typeof paypal !== 'undefined') {
    initializePayPal(totalAmount);
  }
  
  // Initialize Google Pay button if Google Pay SDK is loaded
  if (typeof google !== 'undefined' && google.payments) {
    initializeGooglePayButton(totalAmount);
  }
}

// Initialize PayPal payment
function initializePayPal(amount) {
  paypal.Buttons({
    createOrder: function(data, actions) {
      return actions.order.create({
        purchase_units: [{
          amount: {
            value: amount
          }
        }]
      });
    },
    onApprove: function(data, actions) {
      return actions.order.capture().then(function(details) {
        alert('Transaction completed by ' + details.payer.name.given_name);
        placeOrder('paypal');
      });
    },
    onError: function(err) {
      console.error('PayPal error:', err);
      alert('An error occurred during the PayPal transaction.');
    }
  }).render('#paypal-button-container');
}

// Initialize Google Pay button
function initializeGooglePayButton(amount) {
  const paymentsClient = new google.payments.api.PaymentsClient({environment: 'TEST'});
  
  const paymentDataRequest = {
    apiVersion: 2,
    apiVersionMinor: 0,
    allowedPaymentMethods: [{
      type: 'CARD',
      parameters: {
        allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
        allowedCardNetworks: ['MASTERCARD', 'VISA']
      },
      tokenizationSpecification: {
        type: 'PAYMENT_GATEWAY',
        parameters: {
          gateway: 'example',
          gatewayMerchantId: 'exampleGatewayMerchantId'
        }
      }
    }],
    merchantInfo: {
      merchantId: '12345678901234567890',
      merchantName: 'Pampass Grass'
    },
    transactionInfo: {
      totalPriceStatus: 'FINAL',
      totalPrice: amount.toString(),
      currencyCode: 'USD',
      countryCode: 'US'
    }
  };
  
  const button = paymentsClient.createButton({
    onClick: function() {
      paymentsClient.loadPaymentData(paymentDataRequest)
        .then(function(paymentData) {
          // Handle successful payment
          alert('Google Pay transaction completed successfully.');
          placeOrder('google');
        })
        .catch(function(err) {
          // Handle errors
          console.error('Google Pay error:', err);
          if (err.statusCode !== 'CANCELED') {
            alert('An error occurred during the Google Pay transaction.');
          }
        });
    }
  });
  
  document.getElementById('google-pay-button-container').appendChild(button);
}

// Initialize Apple Pay session
function initializeApplePaySession() {
  // In a real implementation, you would create an Apple Pay session
  // This is just a placeholder for the demo
  console.log('Apple Pay session initialized');
}

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
  // Display order summary
  displayOrderSummary();
  updateCartCount();
  
  // Place order button event listener
  document.getElementById('place-order').addEventListener('click', function() {
    // Simple form validation
    const shippingForm = document.getElementById('shipping-form');
    const paymentForm = document.getElementById('payment-form');
    
    if (shippingForm.checkValidity() && paymentForm.checkValidity()) {
      placeOrder();
    } else {
      // Trigger form validation
      shippingForm.classList.add('was-validated');
      paymentForm.classList.add('was-validated');
      
      // Show alert if forms are invalid
      if (!shippingForm.checkValidity() || !paymentForm.checkValidity()) {
        alert('Please fill in all required fields.');
      }
    }
  });
  
  // Alternative payment options event listeners (Apple Pay only)
  const applePayButton = document.querySelector('.payment-option[data-payment="apple"]');
  if (applePayButton) {
    applePayButton.addEventListener('click', function() {
      const paymentMethod = this.getAttribute('data-payment');
      handleAlternativePayment(paymentMethod);
    });
  }
});