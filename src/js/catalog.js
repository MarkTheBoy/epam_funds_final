document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('catalog-products');
  const resultsCount = document.getElementById('results-count');
  const pageNumber = document.getElementById('page-number');
  const previousButton = document.getElementById('previous-page');
  const nextButton = document.getElementById('next-page');
  const searchForm = document.getElementById('catalog-search-form');
  const searchInput = document.getElementById('catalog-search');
  const bestSetsList = document.querySelector('.best-sets-list');
  const perPage = 12;
  let page = 1;
  let filtered = [];

  const render = () => {
    const start = (page - 1) * perPage;
    const pageProducts = filtered.slice(start, start + perPage);
    grid.innerHTML = pageProducts.map((product) => card(product)).join('')
      || '<p class="empty-state">No products match these filters.</p>';
    resultsCount.textContent = filtered.length
      ? `Showing ${start + 1}–${Math.min(start + perPage, filtered.length)} of ${filtered.length} results`
      : '0 results';
    pageNumber.textContent = `Page ${page} of ${Math.max(1, Math.ceil(filtered.length / perPage))}`;
    previousButton.disabled = page === 1;
    nextButton.disabled = page >= Math.ceil(filtered.length / perPage);
  };

  const renderBestSets = (items) => {
    const sets = items.filter((product) => product.category === 'luggage sets');
    const randomizedSets = [...sets].sort(() => Math.random() - 0.5);
    bestSetsList.innerHTML = randomizedSets.map((product) => `
      <a class="best-set-item" href="${productUrl(product.id)}" data-product-id="${product.id}">
        <img src="${productImage(product)}" alt="${product.name}" loading="lazy">
        <span>${product.name}<strong>$${product.price.toLocaleString()}</strong></span>
      </a>`).join('') || '<p>No luggage sets are available.</p>';
  };

  try {
    const products = await loadProducts();
    window.productCatalog = products;
    filtered = [...products];
    render();
    renderBestSets(products);
  } catch (error) {
    showToast(error.message);
    return;
  }

  const readFilters = () => Object.fromEntries(
    [...document.querySelectorAll('[data-filter]')].map((control) => [
      control.dataset.filter,
      control.type === 'checkbox' ? control.checked : control.value
    ])
  );

  const applyFilters = () => {
    const filters = readFilters();
    filtered = products.filter((product) => (!filters.category || product.category === filters.category)
      && (!filters.color || product.color === filters.color)
      && (!filters.size || product.size === filters.size
        || product.size.split(',').map((size) => size.trim()).includes(filters.size))
      && (!filters.salesStatus || product.salesStatus));

    const sort = document.getElementById('sort-select').value;
    if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'popularity') filtered.sort((a, b) => b.popularity - a.popularity);
    if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    page = 1;
    render();
  };

  document.querySelectorAll('[data-filter]').forEach((control) => control.addEventListener('change', applyFilters));
  document.getElementById('sort-select').addEventListener('change', applyFilters);
  document.getElementById('reset-filters').addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach((control) => {
      if (control.type === 'checkbox') control.checked = false;
      else control.value = '';
    });
    document.querySelectorAll('.filter-dropdown').forEach((dropdown) => { dropdown.open = false; });
    document.getElementById('sort-select').value = 'default';
    applyFilters();
  });

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = searchInput.value.trim().toLocaleLowerCase();
    if (!query) {
      showToast('Enter a product name to search.');
      searchInput.focus();
      return;
    }
    const found = products.find((product) => product.name.toLocaleLowerCase() === query)
      || products.find((product) => product.name.toLocaleLowerCase().includes(query));
    if (found) location.href = productUrl(found.id);
    else showToast('Product not found');
  });

  previousButton.addEventListener('click', () => {
    if (page > 1) { page -= 1; render(); }
  });
  nextButton.addEventListener('click', () => {
    if (page < Math.ceil(filtered.length / perPage)) { page += 1; render(); }
  });

  document.querySelectorAll('.filter-dropdown').forEach((dropdown) => {
    dropdown.addEventListener('mouseenter', () => { dropdown.open = true; });
    dropdown.addEventListener('mouseleave', () => { dropdown.open = false; });
  });
});
