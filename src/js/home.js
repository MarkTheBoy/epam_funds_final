document.addEventListener('DOMContentLoaded', async () => {
  try {
    products = await loadProducts();
    const featured = products.filter((p) => p.blocks.includes('Selected Products') || p.blocks.includes('New Products Arrival'));
    const render = (selector, list, images = [], actionLabel) => { const element = document.querySelector(selector); if (element) element.innerHTML = list.map((product, index) => card(product, images[index], actionLabel)).join(''); };
    const homeRoot = 'images/Homepage/';
    render('#travel-slider', products.slice(0, 4));
    render('#selected-products', products.slice(0, 4), [`${homeRoot}suitcase red.png`, `${homeRoot}suitcase-beige.png`, `${homeRoot}suitcase-pink.png`, `${homeRoot}suitcase-blue.png`]);
    render('#new-products', products.slice(8, 12), [`${homeRoot}suitcase hand grey.png`, `${homeRoot}suitcase small yellow.png`, `${homeRoot}suitcase blue.png`, `${homeRoot}suitcase dark-blue.png`], 'View Product');
    let offset = 0; document.querySelector('.slider-next')?.addEventListener('click', () => { offset = (offset + 1) % products.length; render('#travel-slider', products.slice(offset, offset + 4)); }); document.querySelector('.slider-prev')?.addEventListener('click', () => { offset = (offset - 1 + products.length) % products.length; render('#travel-slider', products.slice(offset, offset + 4)); });
  } catch (error) { showToast(error.message); }
});