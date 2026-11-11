document.addEventListener('DOMContentLoaded', async () => {
  try {
    products = await loadProducts();
    const product = products.find((item) => item.id === new URLSearchParams(location.search).get('id')) || products[0];
    const root = document.getElementById('product-content');
    const relatedProducts = products.filter((item) => item.id !== product.id).sort(() => Math.random() - .5).slice(0, 4);
    root.innerHTML = `<a class="back-link" href="catalog.html">← Back to catalog</a><div class="product-detail"><div class="detail-image"><img src="${productImage(product)}" alt="${product.name}"></div><div class="detail-info"><p class="eyebrow">${product.category}</p><h1>${product.name}</h1><div>${stars(product.rating)} <span>${product.rating} / 5</span></div><p class="detail-description">Designed for the modern traveller, this durable piece combines considered storage with a smooth, effortless roll.</p><strong class="detail-price">$${product.price.toLocaleString()}</strong><div class="detail-actions"><div class="quantity"><button class="detail-minus">−</button><span id="detail-quantity">1</span><button class="detail-plus">+</button></div><button id="detail-add" class="button button-dark">Add to cart <span>→</span></button></div><div class="detail-tabs"><button class="tab-active">Details</button><button>Reviews</button><button>Shipping policy</button></div><p class="detail-note">Premium materials · 2-year warranty · Free shipping over $100</p></div></div><section class="section related"><div class="section-heading"><h2>You may also like</h2><a class="text-link" href="catalog.html">View all →</a></div><div class="product-grid">${relatedProducts.map((item) => card(item)).join('')}</div></section>`;
    let quantity = 1;
    root.querySelector('.detail-minus').addEventListener('click', () => { quantity = Math.max(1, quantity - 1); root.querySelector('#detail-quantity').textContent = quantity; });
    root.querySelector('.detail-plus').addEventListener('click', () => { quantity += 1; root.querySelector('#detail-quantity').textContent = quantity; });
    root.querySelector('#detail-add').addEventListener('click', () => addToCart(product, quantity));
  } catch (error) { showToast(error.message); }
});