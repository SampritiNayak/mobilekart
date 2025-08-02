document.addEventListener('DOMContentLoaded', () => {
  const cartContainer = document.getElementById('cart-container');
  const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

  if (cartItems.length === 0) {
    cartContainer.innerHTML = `<p>Your cart is empty.</p>`;
    return;
  }

  let html = '<div class="product-grid">';
  cartItems.forEach(item => {
    html += `
      <div class="product-card">
        <img src="${item.img}" alt="${item.title}" />
        <h3>${item.title}</h3>
        <p>${item.price}</p>
      </div>
    `;
  });
  html += '</div>';

  cartContainer.innerHTML = html;
});
