document.addEventListener('DOMContentLoaded', async () => {
  try {
    const products = await loadProducts();
    window.productCatalog = products;
    const requestedId = new URLSearchParams(location.search).get('id') || sessionStorage.getItem('best-shop-last-product');
    const root = document.getElementById('product-content');
    const normalizedId = String(requestedId || '').trim().toLowerCase();
    const product = products.find((item) => String(item.id).trim().toLowerCase() === normalizedId);
    if (!product) {
      root.innerHTML = '<div class="empty-state"><h1>Product not found</h1><p>Please choose a suitcase from the catalog.</p><a class="button button-dark" href="catalog.html">Back to catalog</a></div>';
      return;
    }
    const relatedProducts = products.filter((item) => item.id !== product.id).sort(() => Math.random() - 0.5).slice(0, 4);
    root.innerHTML = `<a class="back-link" href="catalog.html">← Back to catalog</a>
      <div class="product-detail"><div class="detail-image"><img src="${productImage(product)}" alt="${product.name}"></div>
      <div class="detail-info"><p class="eyebrow">${product.category}</p><h1>${product.name}</h1>
      <div>${stars(product.rating)} <a class="review-jump" href="#product-reviews">(${product.rating} | Clients Review)</a></div>
      <strong class="detail-price">$${product.price.toLocaleString()}</strong>
      <p class="detail-description">The new ${product.name} is designed to elevate every journey. Its durable, lightweight shell combines eco-conscious materials with rugged protection.<br><br>The ergonomic handle and smooth spinner wheels ensure effortless mobility. Inside, modular compartments keep your belongings secure and neatly organized.</p>
      <div class="product-options"><label>Size<select><option>Choose option</option><option>${product.size}</option></select></label><label>Color<select><option>Choose option</option><option>${product.color}</option></select></label><label>Category<select><option>Choose option</option><option>${product.category}</option></select></label></div>
      <div class="detail-actions"><div class="quantity"><button class="detail-minus" aria-label="Decrease quantity">−</button><span id="detail-quantity">1</span><button class="detail-plus" aria-label="Increase quantity">+</button></div><button id="detail-add" class="button button-dark">Add To Cart</button></div><p class="payment-label">Payment:  VISA  AMERICAN EXPRESS  Mastercard  PayPal</p></div></div>
      <section class="product-reviews" id="product-reviews"><nav class="detail-tabs" aria-label="Product information"><button class="tab-active" data-tab="details">Details</button><button data-tab="reviews">Reviews</button><button data-tab="shipping">Shipping policy</button></nav>
      <div class="tab-panel" data-panel="details"><p>Vestibulum commodo sapien non elit porttitor, vitae volutpat nibh mollis. Nulla porta risus id neque tempor, in efficitur justo imperdiet. Etiam a ex at ante tincidunt imperdiet. Nunc congue ex vel nisl viverra, sit amet aliquet lectus ullamcorper. Praesent luctus lacus non lorem elementum, eu tristique sapien suscipit.</p><p>Proin iaculis nibh vitae lectus mollis bibendum. Quisque varius eget urna sit amet luctus. Suspendisse potenti.</p></div>
      <div class="tab-panel reviews-panel" data-panel="reviews" hidden><div><h3>1 review for ${product.name}</h3><article class="customer-review"><img src="../images/Product Card/review customer.png" alt=""><div><strong>Ella Harper</strong><small> / June 11, 2025</small><p>Proin iaculis nibh vitae lectus mollis. Quisque varius eget urna sit amet luctus. Suspendisse potenti.</p></div><span class="review-stars">★★★★☆</span></article></div>
      <form class="review-form" novalidate><h3>Add Review</h3><p>Your email address won’t be shared with anybody. Required fields have the symbol <em>*</em></p><label class="rating-input">RATE PRODUCT <span aria-label="Choose a rating">☆☆☆☆☆</span></label><textarea required placeholder="Your Review*"></textarea><div class="review-fields"><input required placeholder="Your Name*"><input type="email" required placeholder="Your Email*"></div><label class="save-review"><input type="checkbox"> Save my name, email, and website in this browser for when I leave another comment.</label><button class="button button-dark" type="submit">SUBMIT</button><p class="review-message form-message" aria-live="polite"></p></form></div>
      <div class="tab-panel" data-panel="shipping" hidden><p>Orders are carefully packed and dispatched within 1–2 business days. Delivery times depend on your location.</p></div></section>
      <section class="section related"><div class="section-heading"><h2>You May Also Like</h2></div><div class="product-grid">${relatedProducts.map((item) => card(item)).join('')}</div></section>`;
    let quantity = 1;
    root.querySelector('.detail-minus').addEventListener('click', () => { quantity = Math.max(1, quantity - 1); root.querySelector('#detail-quantity').textContent = quantity; });
    root.querySelector('.detail-plus').addEventListener('click', () => { quantity += 1; root.querySelector('#detail-quantity').textContent = quantity; });
    root.querySelector('#detail-add').addEventListener('click', () => addToCart(product, quantity));
    root.querySelectorAll('[data-tab]').forEach((tab) => tab.addEventListener('click', () => {
      root.querySelectorAll('[data-tab]').forEach((item) => item.classList.toggle('tab-active', item === tab));
      root.querySelectorAll('[data-panel]').forEach((panel) => { panel.hidden = panel.dataset.panel !== tab.dataset.tab; });
    }));
    root.querySelector('.review-jump').addEventListener('click', (event) => { event.preventDefault(); root.querySelector('[data-tab="reviews"]').click(); root.querySelector('#product-reviews').scrollIntoView({ behavior: 'smooth' }); });
    const reviewForm = root.querySelector('.review-form');
    const reviewMessage = reviewForm.querySelector('.review-message');
    reviewForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const requiredFields = [...reviewForm.querySelectorAll('[required]')];
      const invalidField = requiredFields.find((field) => !field.value.trim()
        || (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())));
      if (invalidField) {
        reviewMessage.className = 'review-message form-message error';
        reviewMessage.textContent = 'Please complete all required fields with a valid email address.';
        invalidField.focus();
        return;
      }
      reviewMessage.className = 'review-message form-message success';
      reviewMessage.textContent = 'Thank you for your review.';
      showToast('Thank you for your review');
      reviewForm.reset();
    });
    const rating = root.querySelector('.rating-input span');
    rating.addEventListener('click', (event) => {
      const bounds = rating.getBoundingClientRect();
      const value = Math.max(1, Math.min(5, Math.ceil(((event.clientX - bounds.left) / bounds.width) * 5)));
      rating.textContent = '★'.repeat(value) + '☆'.repeat(5 - value);
      rating.dataset.value = value;
    });
  } catch (error) { showToast(error.message); }
});
