const DATA_URL = `${document.body.dataset.page === 'home' ? '' : '../'}assets/data.json`;
const assetRoot = document.body.dataset.page === 'home' ? 'images/' : '../images/';
const productAssets = {
  SU001: 'Catalog Page/Provided/product-01.png', SU002: 'Catalog Page/Provided/product-02.png',
  SU003: 'Catalog Page/Provided/product-03.png', SU004: 'Catalog Page/Provided/product-04.png',
  SU005: 'Catalog Page/Provided/product-05.png', SU006: 'Catalog Page/Provided/product-06.png',
  SU007: 'Catalog Page/Provided/product-07.png', SU008: 'Catalog Page/Provided/product-08.png',
  SU009: 'Catalog Page/Provided/product-09.png', SU010: 'Catalog Page/Provided/product-10.png',
  SU011: 'Catalog Page/Provided/product-11.png', SU012: 'Catalog Page/Provided/product-12.png',
  KL013: 'Catalog Page/kid suitcase-2.png', KL014: 'Catalog Page/kid suitcase-3.png',
  KL015: 'Catalog Page/kid suitcase-4.png', KL016: 'Catalog Page/kid suitcase-5.png',
  SET017: 'Catalog Page/set of suitcases blue - small.png',
  SET018: 'Catalog Page/set of suitcases black - small.png',
  CO019: 'Catalog Page/suitcase brown.png', CO020: 'Catalog Page/suitcase orange.png'
};
const productImage = (product) => {
  return `${assetRoot}${productAssets[product.id] || productAssets.SU001}`;
};
const getCart = () => {
  try {
    const cart = JSON.parse(localStorage.getItem('best-shop-cart') || '[]');
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
};
const saveCart = (cart) => { localStorage.setItem('best-shop-cart', JSON.stringify(cart)); updateCartCount(); };
const updateCartCount = () => { const count = getCart().reduce((sum, item) => sum + item.quantity, 0); document.querySelectorAll('.cart-count').forEach((el) => { el.textContent = count; el.hidden = count === 0; }); };
const addToCart = (product, quantity = 1) => {
  const cart = getCart();
  const normalize = (value) => String(value || '').trim().toLowerCase();
  const existing = cart.find((item) => normalize(item.name) === normalize(product.name)
    && normalize(item.size) === normalize(product.size)
    && normalize(item.color) === normalize(product.color));
  if (existing) existing.quantity += quantity; else cart.push({ ...product, quantity });
  saveCart(cart); showToast('Added to your cart');
};
const showToast = (message) => { const toast = document.createElement('div'); toast.className = 'toast'; toast.textContent = message; document.body.append(toast); setTimeout(() => toast.remove(), 2600); };
const stars = (rating) => `<span class="stars">${'★'.repeat(Math.round(rating))}${'☆'.repeat(5 - Math.round(rating))}</span>`;
const card = (product, imageOverride = '', actionLabel = 'Add to Cart') => `<article class="product-card" data-id="${product.id}"><a class="product-image" href="${productUrl(product.id)}" data-product-id="${product.id}" aria-label="View ${product.name}">${product.salesStatus ? '<span class="sale-badge">SALE</span>' : ''}<img src="${imageOverride || productImage(product)}" alt="${product.name}" loading="lazy"><span class="quick-view">View product →</span></a><div class="card-info"><h3><a href="${productUrl(product.id)}" data-product-id="${product.id}">${product.name}</a></h3><strong>$${product.price.toLocaleString()}</strong></div><div class="card-meta"><button class="add-cart" data-id="${product.id}">${actionLabel}</button></div></article>`;
const productUrl = (id) => `${location.pathname.includes('/html/') ? '' : 'html/'}product.html?id=${encodeURIComponent(id)}`;
window.productCatalog = [];
const loadProducts = async () => {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error('Unable to load product catalog');
  }
  return (await response.json()).data;
};
const openLogin = () => { document.getElementById('modal-root').innerHTML = `<div class="modal-backdrop"><div class="modal"><button class="modal-close" type="button" aria-label="Close login">×</button><p class="eyebrow">Welcome back</p><h2>Log in</h2><form id="login-form"><label>Email<input type="email" required pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}" placeholder="you@example.com"></label><label>Password<div class="password-field"><input type="password" required minlength="6" id="password"><button type="button" class="password-toggle" aria-label="Show password"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle></svg></button></div></label><button class="button button-dark" type="submit">Log in <span>→</span></button><p class="form-message"></p></form></div></div>`; };
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  const benefitsRoot = document.body.dataset.page === 'home' ? 'images/' : '../images/';
  const uiRoot = document.body.dataset.page === 'home' ? 'images/' : '../images/';
  const pageRoot = document.body.dataset.page === 'home' ? 'html/' : '';
  footer.innerHTML = `<section class="benefits"><div class="container"><h3>Our Benefits</h3><div><span><img src="${benefitsRoot}Benefits/travel.png" alt="">Nisi sodales eget donec quis.</span><span><img src="${benefitsRoot}Benefits/delivery.png" alt="">Dolor eu varius. Morbi fermentum velit.</span><span><img src="${benefitsRoot}Benefits/payment.png" alt="">Malesuada fames ac ante ipsum.</span><span><img src="${benefitsRoot}Benefits/education.png" alt="">Nisi sodales eget donec quis.</span></div></div></section>
    <div class="container footer-inner">
      <div class="footer-top-row">
        <div class="footer-link-columns">
          <div><h4><a href="${pageRoot}about.html">About Us</a></h4><a href="${pageRoot}about.html">Organisation</a><a href="${pageRoot}about.html">Partners</a><a href="${pageRoot}about.html">Clients</a></div>
          <div><h4>Interesting Links</h4><a href="${pageRoot}about.html">Photo Gallery</a><a href="${pageRoot}about.html#team">Our Team</a><a href="${pageRoot}about.html">Socials</a></div>
          <div><h4>Achievements</h4><a href="${pageRoot}about.html">Winning Awards</a><a href="${pageRoot}about.html">Press</a><a href="${pageRoot}about.html">Our Amazing Clients</a></div>
        </div>
        <div class="contact-column"><h4><a href="${pageRoot}contact.html">Contact Us</a></h4><p>Bendum dolor eu varius. Morbi fermentum velit egonetoc. volutpat orci. Sed ipsum felis, tristique egestas et, convallis ac velit consequat nec luctus.</p></div>
      </div>
      <div class="footer-bottom-row">
        <div class="shipping-info"><h4>Shipping Information</h4><p>Nulla eleifend pulvinar purus, molestie euismod odio imperdiet ac. Ut sit amet erat nec nibh rhoncus varius in non lorem. Donec interdum, lectus in convallis pulvinar, enim elit porta sapien, vel finibus erat felis sed neque. Etiam aliquet neque sagittis erat tincidunt aliquam.</p></div>
        <div class="contact-details-grid">
          <div><img src="${uiRoot}UI/phone.png" alt=""><span>Phone: (+63) 236 6322</span></div>
          <div><img src="${uiRoot}UI/mail.png" alt=""><span>public@news.com</span></div>
          <div><img src="${uiRoot}UI/clock.png" alt=""><span>Mon - Fri: 10am - 6pm<br>Sat - Sun: 10am - 6pm</span></div>
          <div><img src="${uiRoot}UI/location.png" alt=""><span>639 Jade Valley,<br>Washington Dc</span></div>
        </div>
      </div>
    </div>
    <small class="copyright">© Copyright ${new Date().getFullYear()}</small>`;
  document.body.append(footer);
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  menuToggle?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', (event) => {
    const target = event.target;
    const productLink = target.closest('[data-product-id]');
    if (productLink) sessionStorage.setItem('best-shop-last-product', productLink.dataset.productId);
    if (target.closest('.login-trigger')) openLogin();
    if (target.closest('.modal-close') || target.classList.contains('modal-backdrop')) document.getElementById('modal-root').innerHTML = '';
    const toggle = target.closest('.password-toggle'); if (toggle) { const input = document.getElementById('password'); input.type = input.type === 'password' ? 'text' : 'password'; toggle.classList.toggle('is-visible', input.type === 'text'); toggle.setAttribute('aria-label', input.type === 'password' ? 'Show password' : 'Hide password'); }
    const add = target.closest('.add-cart'); if (add) { const item = window.productCatalog.find((p) => p.id === add.dataset.id); if (item) { event.stopPropagation(); addToCart(item); } }
    const product = target.closest('.product-card[data-id]'); if (product && !target.closest('button.add-cart') && !target.closest('a')) location.href = productUrl(product.dataset.id);
  });
  document.addEventListener('submit', (event) => { if (event.target.id === 'login-form') { event.preventDefault(); event.target.querySelector('.form-message').textContent = 'You are logged in.'; setTimeout(() => document.getElementById('modal-root').innerHTML = '', 700); } });
});
