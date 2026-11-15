const travelSlides = [
  'images/Homepage/suitcase real-live.png',
  'images/Homepage/suitcase real-live-1.png',
  'images/Homepage/suitcase real-live-2.png',
  'images/Homepage/suitcase real-live-3.png'
];
const travelCaptions = [
  ['Discover somewhere new.', 'Make every journey memorable.', 'Pack light and go far.', 'Your next adventure awaits.'],
  ['Find your way to the coast.', 'Take the scenic route.', 'A little trip goes a long way.', 'Travel at your own pace.'],
  ['Ready for the next stop?', 'Bring home a new story.', 'Go where the day takes you.', 'Every mile has a memory.']
];

document.addEventListener('DOMContentLoaded', async () => {
  const travelGrid = document.querySelector('.travel-grid');
  if (travelGrid) {
    const carousel = document.createElement('div');
    carousel.className = 'travel-carousel';
    travelGrid.parentNode.insertBefore(carousel, travelGrid);
    carousel.append(travelGrid);

    const previous = document.createElement('button');
    previous.type = 'button';
    previous.className = 'slider-prev';
    previous.setAttribute('aria-label', 'Previous travel photos');
    previous.textContent = '‹';

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'slider-next';
    next.setAttribute('aria-label', 'Next travel photos');
    next.textContent = '›';

    carousel.prepend(previous);
    carousel.append(next);

    let offset = 0;
    const renderSlides = () => {
      const visibleSlides = Math.min(3, travelSlides.length);
      travelGrid.replaceChildren();
      for (let index = 0; index < visibleSlides; index += 1) {
        const slideIndex = (offset + index) % travelSlides.length;
        const tile = document.createElement('article');
        tile.className = 'travel-slide';
        tile.style.backgroundImage = `url("${travelSlides[slideIndex]}")`;

        const title = document.createElement('strong');
        title.textContent = travelCaptions[index][Math.floor(Math.random() * travelCaptions[index].length)];
        const description = document.createElement('small');
        description.textContent = 'Duis vestibulum elit vel neque. Quisque scelerisque nisi.';
        tile.append(title, description);
        travelGrid.append(tile);
      }
    };

    previous.addEventListener('click', () => {
      offset = (offset - 1 + travelSlides.length) % travelSlides.length;
      renderSlides();
    });
    next.addEventListener('click', () => {
      offset = (offset + 1) % travelSlides.length;
      renderSlides();
    });
    renderSlides();
  }

  try {
    const products = await loadProducts();
    window.productCatalog = products;
    const render = (selector, list, actionLabel = 'Add to Cart', images = []) => {
      const element = document.querySelector(selector);
      if (element) element.innerHTML = list.map((product, index) => card(product, images[index], actionLabel)).join('');
    };
    const selectedProducts = products.filter((product) => product.blocks?.includes('Selected Products'));
    const newProducts = products.filter((product) => product.blocks?.includes('New Products Arrival'));
    render('#selected-products', selectedProducts);
    render('#new-products', newProducts, 'View Product');
  } catch (error) {
    showToast(error.message);
  }
});
