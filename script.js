const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    const imgSrc = card.querySelector('img').src;
    const title = card.querySelector('h3').innerText;
    const price = card.querySelector('p').innerText;

    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    const existing = cartItems.find(item => item.title === title);

    if (!existing) {
      cartItems.push({ img: imgSrc, title: title, price: price });
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
      alert(`${title} added to cart!`);
    } else {
      alert(`${title} is already in cart!`);
    }
  });
});
