document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('cart-content');
  const shipping = 30;

  const render = () => {
    const cart = getCart();
    if (!cart.length) {
      root.innerHTML = '<div class="empty-cart"><span>✦</span><h2>Your cart is empty</h2><p>Use the catalog to add new items.</p><a class="button button-dark" href="catalog.html">Explore catalog</a></div>';
      return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = subtotal > 3000 ? subtotal * 0.1 : 0;
    const total = subtotal - discount + shipping;
    root.innerHTML = `<div class="cart-layout">
      <div class="cart-table">
        <div class="cart-table-header"><span>IMAGE</span><span>PRODUCT NAME</span><span>PRICE</span><span>QUANTITY</span><span>TOTAL</span><span>DELETE</span></div>
        <div class="cart-items">${cart.map((item, index) => `<article class="cart-item">
          <img class="cart-product-image" src="${productImage(item)}" alt="${item.name}">
          <div class="cart-item-info"><h3>${item.name}</h3></div>
          <strong class="cart-unit-price">$${item.price.toLocaleString()}</strong>
          <div class="quantity"><button data-action="minus" data-index="${index}" aria-label="Decrease ${item.name} quantity">−</button><span>${item.quantity}</span><button data-action="plus" data-index="${index}" aria-label="Increase ${item.name} quantity">+</button></div>
          <strong class="cart-line-total">$${(item.price * item.quantity).toLocaleString()}</strong>
          <button class="remove-item" data-action="remove" data-index="${index}" aria-label="Remove ${item.name} from cart"><img src="../images/UI/trash-bin.png" alt=""></button>
        </article>`).join('')}</div>
        <div class="cart-below"><div class="cart-actions"><a class="button button-pink" href="catalog.html">Continue Shopping</a><button id="clear-cart" class="button button-pink">Clear Shopping Cart</button></div>
          <aside class="cart-summary"><p>Sub Total <strong>$${subtotal.toLocaleString()}</strong></p>${discount ? `<p>Discount <strong>−$${discount.toLocaleString()}</strong></p>` : ''}<p>Shipping <strong>$${shipping}</strong></p><p class="total">Total <strong>$${total.toLocaleString()}</strong></p><button id="checkout" class="button button-pink">Checkout</button></aside>
        </div>
      </div>
    </div>`;
  };

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const cart = getCart();
    const itemIndex = Number(button.dataset.index);
    const item = cart[itemIndex];
    if (!item) return;
    if (button.dataset.action === 'remove') cart.splice(itemIndex, 1);
    if (button.dataset.action === 'minus' && item.quantity > 1) item.quantity -= 1;
    if (button.dataset.action === 'plus') item.quantity += 1;
    saveCart(cart);
    render();
  });

  root.addEventListener('click', (event) => {
    if (event.target.closest('#clear-cart')) { saveCart([]); render(); }
    if (event.target.closest('#checkout')) {
      saveCart([]);
      root.innerHTML = '<div class="empty-cart"><span>✓</span><h2>Thank you for your purchase.</h2><p>Your order has been received.</p><a class="button button-dark" href="catalog.html">Continue shopping</a></div>';
    }
  });

  render();
});
