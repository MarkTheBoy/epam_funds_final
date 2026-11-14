const DATA_URL = `${document.body.dataset.page === 'home' ? '' : '../'}assets/data.json`;
const assetRoot = document.body.dataset.page === 'home' ? 'images/' : '../images/';
const productAssets = [
  'Catalog Page/Provided/product-01.png', 'Catalog Page/Provided/product-02.png', 'Catalog Page/Provided/product-03.png',
  'Catalog Page/Provided/product-04.png', 'Catalog Page/Provided/product-05.png', 'Catalog Page/Provided/product-06.png',
  'Catalog Page/Provided/product-07.png', 'Catalog Page/Provided/product-08.png', 'Catalog Page/Provided/product-09.png',
  'Catalog Page/Provided/product-10.png', 'Catalog Page/Provided/product-11.png', 'Catalog Page/Provided/product-12.png',
  'Catalog Page/set of suitcases black - small.png', 'Catalog Page/set of suitcases blue - small.png',
  'Catalog Page/set of suitcases green - small.png', 'Catalog Page/set of suitcases red - small.png',
  'Catalog Page/set of suitcases yellow - small.png', 'Homepage/suitcase-beige.png',
  'Homepage/suitcase-blue.png', 'Homepage/suitcase-pink.png'
];
const productImage = (product) => `${assetRoot}${productAssets[Number(product.id.slice(2)) - 1] || productAssets[0]}`;
const getCart = () => JSON.parse(localStorage.getItem('best-shop-cart') || '[]');
const saveCart = (cart) => { localStorage.setItem('best-shop-cart', JSON.stringify(cart)); updateCartCount(); };
const updateCartCount = () => { const count = getCart().reduce((sum, item) => sum + item.quantity, 0); document.querySelectorAll('.cart-count').forEach((el) => { el.textContent = count; el.hidden = count === 0; }); };
const addToCart = (product, quantity = 1) => {
  const cart = getCart(); const existing = cart.find((item) => item.id === product.id && item.size === product.size && item.color === product.color);
  if (existing) existing.quantity += quantity; else cart.push({ ...product, quantity });
  saveCart(cart); showToast('Added to your cart');
};
const showToast = (message) => { const toast = document.createElement('div'); toast.className = 'toast'; toast.textContent = message; document.body.append(toast); setTimeout(() => toast.remove(), 2600); };
const stars = (rating) => `<span class="stars">${'★'.repeat(Math.round(rating))}${'☆'.repeat(5 - Math.round(rating))}</span>`;
const card = (product, imageOverride = '', actionLabel = 'Add to Cart') => `<article class="product-card" data-id="${product.id}"><a class="product-image" href="${productUrl(product.id)}" data-product-id="${product.id}" aria-label="View ${product.name}">${product.salesStatus ? '<span class="sale-badge">SALE</span>' : ''}<img src="${imageOverride || productImage(product)}" alt="${product.name}" loading="lazy"><span class="quick-view">View product →</span></a><div class="card-info"><h3><a href="${productUrl(product.id)}" data-product-id="${product.id}">${product.name}</a></h3><strong>$${product.price.toLocaleString()}</strong></div><div class="card-meta"><button class="add-cart" data-id="${product.id}">${actionLabel}</button></div></article>`;
const productUrl = (id) => `${location.pathname.includes('/html/') ? '' : 'html/'}product.html?id=${encodeURIComponent(id)}`;
let products = [];
const loadProducts = async () => { const response = await fetch(DATA_URL); if (!response.ok) throw new Error('Unable to load product catalog'); return (await response.json()).data; };
const openLogin = () => { document.getElementById('modal-root').innerHTML = `<div class="modal-backdrop"><div class="modal"><button class="modal-close">×</button><p class="eyebrow">Welcome back</p><h2>Log in</h2><form id="login-form"><label>Email<input type="email" required placeholder="you@example.com"></label><label>Password<div class="password-field"><input type="password" required minlength="6" id="password"><button type="button" class="password-toggle">Show</button></div></label><button class="button button-dark" type="submit">Log in <span>→</span></button><p class="form-message"></p></form></div></div>`; };
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  const benefitsRoot = document.body.dataset.page === 'home' ? 'images/' : '../images/';
  const uiRoot = document.body.dataset.page === 'home' ? 'images/' : '../images/';
  footer.innerHTML = `<section class="benefits"><div class="container"><h3>Our Benefits</h3><div><span><img src="${benefitsRoot}Benefits/travel.png" alt="">Nisi sodales eget donec quis.</span><span><img src="${benefitsRoot}Benefits/delivery.png" alt="">Dolor eu varius. Morbi fermentum velit.</span><span><img src="${benefitsRoot}Benefits/payment.png" alt="">Malesuada fames ac ante ipsum.</span><span><img src="${benefitsRoot}Benefits/education.png" alt="">Nisi sodales eget donec quis.</span></div></div></section><div class="container footer-inner"><div><h4>About Us</h4><a>Organisation</a><a>Partners</a><a>Clients</a></div><div><h4>Interesting Links</h4><a>Photo Gallery</a><a>Our Team</a><a>Socials</a></div><div><h4>Achievements</h4><a>Winning Awards</a><a>Press</a><a>Our Amazing Clients</a></div><div class="contact-column"><h4>Contact Us</h4><p>Bendum dolor eu varius. Morbi fermentum velit egonetoc. volutpat orci. Sed ipsum felis, tristique egestas et, convallis ac velit consequat nec luctus.</p><p class="contact-line"><img src="${uiRoot}UI/phone.png" alt="">Phone: (+63) 236 6322 <img src="${uiRoot}UI/mail.png" alt="">public@news.com</p><p class="contact-line"><img src="${uiRoot}UI/clock.png" alt="">Mon - Fri: 10am - 6pm <img src="${uiRoot}UI/location.png" alt="">639 Jade Valley, Washington Dc</p></div><div class="shipping-info"><h4>Shipping Information</h4><p>Nulla eleifend pulvinar purus, molestie euismod odio imperdiet ac. Ut sit amet erat nec nibh rhoncus varius in non lorem. Donec interdum, lectus in convallis pulvinar, enim elit porta sapien, vel finibus erat felis sed neque. Etiam aliquet neque sagittis erat tincidunt aliquam.</p></div></div><small class="copyright">© Copyright ${new Date().getFullYear()}</small>`;
  document.body.append(footer);
  document.querySelector('.menu-toggle')?.addEventListener('click', () => document.querySelector('.main-nav').classList.toggle('is-open'));
  document.addEventListener('click', (event) => {
    const target = event.target;
    const productLink = target.closest('[data-product-id]');
    if (productLink) sessionStorage.setItem('best-shop-last-product', productLink.dataset.productId);
    if (target.closest('.login-trigger')) openLogin();
    if (target.closest('.modal-close') || target.classList.contains('modal-backdrop')) document.getElementById('modal-root').innerHTML = '';
    const toggle = target.closest('.password-toggle'); if (toggle) { const input = document.getElementById('password'); input.type = input.type === 'password' ? 'text' : 'password'; toggle.textContent = input.type === 'password' ? 'Show' : 'Hide'; }
    const add = target.closest('.add-cart'); if (add) { const item = products.find((p) => p.id === add.dataset.id); if (item) { event.stopPropagation(); addToCart(item); } }
    const product = target.closest('[data-id]'); if (product && !target.closest('button.add-cart') && !target.closest('a')) location.href = productUrl(product.dataset.id);
  });
  document.addEventListener('submit', (event) => { if (event.target.id === 'login-form') { event.preventDefault(); event.target.querySelector('.form-message').textContent = 'You are logged in.'; setTimeout(() => document.getElementById('modal-root').innerHTML = '', 700); } });
});
