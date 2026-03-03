// Simple Myntra-inspired ecommerce front-end

const productsGrid = document.getElementById("products-grid");
const trendingGrid = document.getElementById("trending-grid");
const wishlistGrid = document.getElementById("wishlist-grid");
const filtersContainer = document.getElementById("filters");

const cartToggle = document.getElementById("cart-toggle");
const wishlistToggle = document.getElementById("wishlist-toggle");
const cartDrawer = document.getElementById("cart-drawer");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartItemsCount = document.getElementById("cart-items-count");
const cartTotal = document.getElementById("cart-total");
const backdrop = document.getElementById("backdrop");
const goToCheckoutBtn = document.getElementById("go-to-checkout");
const wishlistCount = document.getElementById("wishlist-count");

const checkoutItemsContainer = document.getElementById("checkout-items");
const summarySubtotal = document.getElementById("summary-subtotal");
const summaryShipping = document.getElementById("summary-shipping");
const summaryTotal = document.getElementById("summary-total");
const checkoutForm = document.getElementById("checkout-form");

const shopNowBtn = document.getElementById("shop-now-btn");
const viewTrendingBtn = document.getElementById("view-trending-btn");

let currentCategory = "All";
let cart = [];
let wishlist = [];

function formatPrice(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function renderFilters() {
  const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
  filtersContainer.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "filter-pill" + (cat === currentCategory ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      currentCategory = cat;
      renderFilters();
      renderProducts();
    });
    filtersContainer.appendChild(btn);
  });
}

function getFilteredProducts() {
  if (currentCategory === "All") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === currentCategory);
}

function isInWishlist(id) {
  return wishlist.some((item) => item.id === id);
}

function createProductCard(product, options = {}) {
  const { context = "catalog" } = options;
  const card = document.createElement("article");
  card.className = "product-card";

  const imgWrapper = document.createElement("div");
  imgWrapper.className = "product-image-wrapper";

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.title;
  img.loading = "lazy";
  imgWrapper.appendChild(img);

  const badge = document.createElement("span");
  badge.className = "product-badge";
  badge.textContent = product.badge;
  imgWrapper.appendChild(badge);

  const body = document.createElement("div");
  body.className = "product-body";

  const title = document.createElement("div");
  title.className = "product-title";
  title.textContent = product.title;

  const subtitle = document.createElement("div");
  subtitle.className = "product-subtitle";
  subtitle.textContent = product.subtitle;

  const meta = document.createElement("div");
  meta.className = "product-meta";
  meta.innerHTML = `
    <span class="product-price">${formatPrice(product.price)}</span>
    <span class="product-rating">★ ${product.rating}</span>
  `;

  const actions = document.createElement("div");
  actions.className = "product-actions";

  if (context === "wishlist") {
    const moveBtn = document.createElement("button");
    moveBtn.className = "btn primary small";
    moveBtn.textContent = "Move to Cart";
    moveBtn.addEventListener("click", () => {
      addToCart(product);
      toggleWishlist(product);
    });

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn outline small";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => toggleWishlist(product));

    actions.appendChild(moveBtn);
    actions.appendChild(removeBtn);
  } else {
    const addBtn = document.createElement("button");
    addBtn.className = "btn primary small";
    addBtn.textContent = "Add to Cart";
    addBtn.addEventListener("click", () => addToCart(product));

    const wishBtn = document.createElement("button");
    wishBtn.className = "btn outline small";
    wishBtn.textContent = isInWishlist(product.id) ? "Wishlisted" : "Wishlist";
    if (isInWishlist(product.id)) {
      wishBtn.style.borderColor = "rgba(255, 75, 139, 0.6)";
      wishBtn.style.color = "#ff4b8b";
    }
    wishBtn.addEventListener("click", () => toggleWishlist(product));

    actions.appendChild(addBtn);
    actions.appendChild(wishBtn);
  }

  body.appendChild(title);
  body.appendChild(subtitle);
  body.appendChild(meta);
  body.appendChild(actions);

  card.appendChild(imgWrapper);
  card.appendChild(body);
  return card;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productsGrid.innerHTML = "";
  filtered.forEach((p) => {
    productsGrid.appendChild(createProductCard(p));
  });
}

function renderTrending() {
  const trending = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 4);
  trendingGrid.innerHTML = "";
  trending.forEach((p) => trendingGrid.appendChild(createProductCard(p)));
}

function renderWishlist() {
  if (!wishlistGrid) return;
  wishlistGrid.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistGrid.innerHTML =
      '<p class="wishlist-empty">No items in your wishlist yet. Tap “Wishlist” on any product to save it here.</p>';
    return;
  }

  wishlist.forEach((item) => {
    const card = createProductCard(item, { context: "wishlist" });
    wishlistGrid.appendChild(card);
  });

  if (wishlistCount) {
    wishlistCount.textContent = wishlist.length;
  }
  if (wishlistToggle) {
    if (wishlist.length > 0) {
      wishlistToggle.classList.add("active");
    } else {
      wishlistToggle.classList.remove("active");
    }
  }
}

function toggleWishlist(product) {
  const index = wishlist.findIndex((item) => item.id === product.id);
  if (index >= 0) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push({ ...product });
  }
  renderWishlist();
  renderProducts();
  renderTrending();
}

function toggleCart(open) {
  const shouldOpen = open !== undefined ? open : !cartDrawer.classList.contains("open");
  if (shouldOpen) {
    cartDrawer.classList.add("open");
    backdrop.classList.add("visible");
  } else {
    cartDrawer.classList.remove("open");
    backdrop.classList.remove("visible");
  }
}

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function updateCartItemQuantity(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }
  updateCartUI();
}

function removeCartItem(id) {
  cart = cart.filter((i) => i.id !== id);
  updateCartUI();
}

function getCartTotals() {
  const items = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 0 && subtotal < 999 ? 79 : 0;
  const total = subtotal + shipping;
  return { items, subtotal, shipping, total };
}

function renderCartItems() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<p style="font-size:0.85rem;color:#a0a6c3;margin-top:8px;">Your cart is empty. Add some styles you love.</p>';
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    img.src = item.image;

    const details = document.createElement("div");
    details.className = "cart-item-details";
    details.innerHTML = `
      <div class="cart-item-title">${item.title}</div>
      <div class="cart-item-meta">${item.category}</div>
    `;

    const qtyControls = document.createElement("div");
    qtyControls.className = "cart-qty-controls";
    const minusBtn = document.createElement("button");
    minusBtn.className = "qty-btn";
    minusBtn.textContent = "−";
    minusBtn.addEventListener("click", () =>
      updateCartItemQuantity(item.id, -1)
    );
    const qtySpan = document.createElement("span");
    qtySpan.textContent = item.qty;
    const plusBtn = document.createElement("button");
    plusBtn.className = "qty-btn";
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () =>
      updateCartItemQuantity(item.id, 1)
    );
    qtyControls.appendChild(minusBtn);
    qtyControls.appendChild(qtySpan);
    qtyControls.appendChild(plusBtn);

    const right = document.createElement("div");
    right.style.textAlign = "right";
    const price = document.createElement("div");
    price.className = "cart-item-price";
    price.textContent = formatPrice(item.price * item.qty);
    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => removeCartItem(item.id));
    right.appendChild(price);
    right.appendChild(removeBtn);

    details.appendChild(qtyControls);

    row.appendChild(img);
    row.appendChild(details);
    row.appendChild(right);
    cartItemsContainer.appendChild(row);
  });
}

function renderCheckoutItems() {
  checkoutItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    checkoutItemsContainer.innerHTML =
      '<p style="font-size:0.85rem;color:#a0a6c3;margin-top:4px;">No items in cart yet.</p>';
    summarySubtotal.textContent = "₹0";
    summaryShipping.textContent = "₹0";
    summaryTotal.textContent = "₹0";
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "order-item";

    const details = document.createElement("div");
    details.className = "order-item-details";
    details.innerHTML = `
      <div class="order-item-title">${item.title}</div>
      <div class="order-item-meta">${item.qty} × ${formatPrice(
      item.price
    )}</div>
    `;

    const price = document.createElement("div");
    price.className = "order-item-price";
    price.textContent = formatPrice(item.price * item.qty);

    row.appendChild(details);
    row.appendChild(price);
    checkoutItemsContainer.appendChild(row);
  });

  const totals = getCartTotals();
  summarySubtotal.textContent = formatPrice(totals.subtotal);
  summaryShipping.textContent = totals.shipping ? formatPrice(totals.shipping) : "Free";
  summaryTotal.textContent = formatPrice(totals.total);
}

function updateCartUI() {
  const totals = getCartTotals();
  cartCount.textContent = totals.items;
  cartItemsCount.textContent = totals.items;
  cartTotal.textContent = formatPrice(totals.total);
  renderCartItems();
  renderCheckoutItems();
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (cart.length === 0) {
    alert("Your cart is empty. Please add items before checkout.");
    return;
  }

  const name = document.getElementById("name").value.trim();

  // Simulated payment flow – integrate real payment here (Stripe/Razorpay/etc.)
  alert(
    `Thank you, ${name || "customer"}! Your demo order has been placed successfully.\n\nIn a real app, this is where payment gateway integration happens.`
  );

  cart = [];
  updateCartUI();
  checkoutForm.reset();
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function initEvents() {
  cartToggle.addEventListener("click", () => toggleCart(true));
  cartClose.addEventListener("click", () => toggleCart(false));
  backdrop.addEventListener("click", () => toggleCart(false));
  goToCheckoutBtn.addEventListener("click", () => {
    toggleCart(false);
    scrollToSection("checkout");
  });
  checkoutForm.addEventListener("submit", handleCheckoutSubmit);
  shopNowBtn.addEventListener("click", () => scrollToSection("collections"));
  viewTrendingBtn.addEventListener("click", () => scrollToSection("trending"));
  if (wishlistToggle) {
    wishlistToggle.addEventListener("click", () => scrollToSection("wishlist"));
  }
}

function init() {
  renderFilters();
  renderProducts();
  renderTrending();
  renderWishlist();
  updateCartUI();
  initEvents();
}

document.addEventListener("DOMContentLoaded", init);

