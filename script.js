let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = `Cart: ${totalItems}`;
  }
}

function renderCart() {
  const cartItemsEl = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total');
  if (!cartItemsEl) return;

  cartItemsEl.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span>${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}</span>
      <button class="remove-btn" data-index="${index}">Remove</button>
    `;
    cartItemsEl.appendChild(div);
  });

  if (cartTotalEl) {
    cartTotalEl.textContent = `Total: $${total.toFixed(2)}`;
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price: parseFloat(price), quantity: 1 });
  }
  renderCart();
  alert(`${name} added to cart!`);
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();

  const shopNowBtn = document.getElementById('shop-now-btn');
  if (shopNowBtn) {
    shopNowBtn.addEventListener('click', () => {
      const featSection = document.getElementById('featured-products');
      if (featSection) {
        featSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = 'products.html';
      }
    });
  }

  const searchInput = document.getElementById('product-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase();
      const cards = document.querySelectorAll('#all-products-grid .product-card');
      cards.forEach(card => {
        const name = card.getAttribute('data-name').toLowerCase();
        card.style.display = name.includes(val) ? 'block' : 'none';
      });
    });
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');
      const cards = document.querySelectorAll('#all-products-grid .product-card');
      cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (cat === 'All' || cardCat === cat) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      const price = btn.getAttribute('data-price');
      addToCart(name, price);
    });
  });

  const cartItemsEl = document.getElementById('cart-items');
  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', (e) => {
      if (e.target.classList.contains('remove-btn')) {
        const index = parseInt(e.target.getAttribute('data-index'));
        cart.splice(index, 1);
        renderCart();
      }
    });
  }

  const modal = document.getElementById('product-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalPrice = document.getElementById('modal-price');
  const modalDesc = document.getElementById('modal-desc');
  const closeBtn = document.querySelector('.close-btn');

  document.querySelectorAll('.view-details').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      modalImg.src = card.querySelector('img').src;
      modalTitle.textContent = card.querySelector('h3').textContent;
      modalPrice.textContent = card.querySelector('p').textContent;
      modalDesc.textContent = card.getAttribute('data-desc') || 'Great quality product.';
      modal.style.display = 'flex';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  const darkModeToggle = document.getElementById('dark-mode-toggle');
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    if (darkModeToggle) darkModeToggle.textContent = 'Light Mode';
  }

  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      darkModeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  const enquiryForm = document.getElementById('enquiry-form');
  const formMsg = document.getElementById('form-msg');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      if (!email.includes('@') || !email.includes('.')) {
        formMsg.style.color = 'red';
        formMsg.textContent = 'Please enter a valid email address.';
        return;
      }
      formMsg.style.color = 'green';
      formMsg.textContent = 'Thank you! Your enquiry has been sent.';
      enquiryForm.reset();
    });
  }
});
