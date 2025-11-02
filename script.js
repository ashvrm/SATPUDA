// 📨 Contact Form
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for contacting Satpuda! We’ll get back to you soon.');
  this.reset();
});

// 🛒 CART FUNCTIONALITY with localStorage + Preview
let cart = JSON.parse(localStorage.getItem('satpudaCart')) || [];

const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const preview = document.getElementById('cartPreview');
const previewItems = document.getElementById('previewItems');
const previewTotal = document.getElementById('previewTotal');
const viewCartBtn = document.getElementById('viewCartBtn');

function saveCart() {
  localStorage.setItem('satpudaCart', JSON.stringify(cart));
}

function updateCart() {
  cartItems.innerHTML = '';
  previewItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    // Full cart list (modal)
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.name} - $${item.price.toFixed(2)}
      <button class="remove-btn" data-index="${index}">x</button>
    `;
    cartItems.appendChild(li);

    // Preview (only first 3 items)
    if (index < 3) {
      const prevLi = document.createElement('li');
      prevLi.textContent = `${item.name} - $${item.price.toFixed(2)}`;
      previewItems.appendChild(prevLi);
    }
  });

  cartTotal.textContent = total.toFixed(2);
  previewTotal.textContent = total.toFixed(2);
  cartCount.textContent = cart.length;

  // Remove button events
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const idx = e.target.getAttribute('data-index');
      cart.splice(idx, 1);
      saveCart();
      updateCart();
    });
  });

  saveCart();
}

// Add to cart buttons
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', e => {
    const card = e.target.closest('.product-card');
    const name = card.getAttribute('data-name');
    const price = parseFloat(card.getAttribute('data-price'));
    cart.push({ name, price });
    saveCart();
    updateCart();
    alert(`${name} added to your cart!`);
  });
});

// Modal controls
cartBtn.addEventListener('click', () => {
  cartModal.style.display = 'flex';
});
closeCart.addEventListener('click', () => {
  cartModal.style.display = 'none';
});
viewCartBtn.addEventListener('click', () => {
  preview.style.display = 'none';
  cartModal.style.display = 'flex';
});

// Checkout button
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty!');
  } else {
    alert(`Thank you for shopping with Satpuda! Your total is $${cartTotal.textContent}.`);
    cart = [];
    saveCart();
    updateCart();
    cartModal.style.display = 'none';
  }
});

// Load cart from storage
updateCart();
