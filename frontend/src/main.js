const API_URL = window.SHOPPY_API_URL ?? '/api';
const fallbackCategories = [
  { id: 'all', name: 'Todo' },
  { id: 'new-in', name: 'New In' },
  { id: 'streetwear', name: 'Streetwear' },
  { id: 'essentials', name: 'Essentials' },
  { id: 'party', name: 'Party Fits' }
];

const state = { products: [], categories: fallbackCategories, activeCategory: 'all', query: '', sort: 'featured', cart: [] };
const elements = {
  chips: document.querySelector('#chips'),
  grid: document.querySelector('#product-grid'),
  search: document.querySelector('#search'),
  sort: document.querySelector('#sort'),
  status: document.querySelector('#status'),
  cartCount: document.querySelector('#cart-count'),
  cartLines: document.querySelector('#cart-lines'),
  subtotal: document.querySelector('#subtotal'),
  shipping: document.querySelector('#shipping'),
  total: document.querySelector('#total')
};

async function fetchJson(path) {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) throw new Error('No se pudo cargar la API');
  return response.json();
}

function renderCategories() {
  elements.chips.innerHTML = state.categories.map((category) => `<button class="${state.activeCategory === category.id ? 'active' : ''}" data-category="${category.id}">${category.name}</button>`).join('');
}

function renderProducts() {
  elements.grid.innerHTML = state.products.map((product) => `
    <article class="product-card">
      <div class="product-media"><img src="${product.image}" alt="${product.name}" /><span>${product.badge}</span></div>
      <div class="product-body">
        <div class="product-title"><h3>${product.name}</h3><p>★ ${product.rating}</p></div>
        <p>${product.description}</p>
        <div class="swatches">${product.colors.map((color) => `<span>${color}</span>`).join('')}</div>
        <div class="product-footer"><strong>${product.price.toFixed(2)}€ <small>${product.compareAt.toFixed(2)}€</small></strong><button data-product="${product.id}">Añadir</button></div>
      </div>
    </article>
  `).join('');
}

function renderCart() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 60 || subtotal === 0 ? 0 : 4.99;
  const total = subtotal + shipping;
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  elements.cartCount.textContent = count;
  elements.cartLines.innerHTML = state.cart.length === 0
    ? '<p>Añade prendas para ver el resumen.</p>'
    : state.cart.map((item) => `<div class="cart-line"><span>${item.quantity}× ${item.name}</span><strong>${(item.price * item.quantity).toFixed(2)}€</strong></div>`).join('');
  elements.subtotal.textContent = `${subtotal.toFixed(2)}€`;
  elements.shipping.textContent = shipping === 0 ? 'Gratis' : `${shipping.toFixed(2)}€`;
  elements.total.textContent = `${total.toFixed(2)}€`;
}

async function loadProducts() {
  const params = new URLSearchParams({ category: state.activeCategory, sort: state.sort });
  if (state.query) params.set('q', state.query);
  elements.status.textContent = 'Actualizando escaparate...';

  try {
    const data = await fetchJson(`/products?${params}`);
    state.products = data.products;
    elements.status.textContent = `${data.total} prendas listas para tu carrito`;
    renderProducts();
  } catch {
    elements.status.textContent = 'No se pudo conectar con el backend.';
  }
}

async function init() {
  try {
    const data = await fetchJson('/categories');
    state.categories = [{ id: 'all', name: 'Todo' }, ...data.categories];
  } catch {
    state.categories = fallbackCategories;
  }
  renderCategories();
  await loadProducts();
}

elements.chips.addEventListener('click', (event) => {
  const category = event.target.dataset.category;
  if (!category) return;
  state.activeCategory = category;
  renderCategories();
  loadProducts();
});

elements.grid.addEventListener('click', (event) => {
  const productId = event.target.dataset.product;
  if (!productId) return;
  const product = state.products.find((item) => item.id === productId);
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) existing.quantity += 1;
  else state.cart.push({ ...product, quantity: 1 });
  renderCart();
});

elements.search.addEventListener('input', (event) => {
  state.query = event.target.value.trim();
  loadProducts();
});

elements.sort.addEventListener('change', (event) => {
  state.sort = event.target.value;
  loadProducts();
});

init();
