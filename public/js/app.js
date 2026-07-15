const productsGrid = document.getElementById("products-grid");
const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");
const productsCount = document.getElementById("products-count");

let availableProducts = [];

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("storeCart")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("storeCart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();

  const count = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  document.querySelectorAll(".cart-badge").forEach((badge) => {
    badge.textContent = count;
  });
}

function getProductIcon(productName) {
  if (productName.includes("هاتف")) {
    return "📱";
  }

  if (productName.includes("سماعة")) {
    return "🎧";
  }

  if (productName.includes("ساعة")) {
    return "⌚";
  }

  return "🛍️";
}

function formatPrice(price) {
  return new Intl.NumberFormat("ar", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(price);
}

function createProductCard(product) {
  const disabled = product.stock <= 0;

  return `
    <article class="product-card">
      <div class="product-image">
        ${getProductIcon(product.name)}
      </div>

      <div class="product-content">
        <h3>${product.name}</h3>

        <p class="product-description">
          ${product.description || "لا يوجد وصف لهذا المنتج"}
        </p>

        <div class="product-footer">
          <span class="product-price">
            ${formatPrice(product.price)} دولار
          </span>

          <button
            class="add-button"
            type="button"
            onclick="addToCart(${product.id})"
            ${disabled ? "disabled" : ""}
          >
            ${disabled ? "نفد المخزون" : "أضف للسلة"}
          </button>
        </div>

        <div class="stock">
          الكمية المتوفرة: ${product.stock}
        </div>
      </div>
    </article>
  `;
}

async function loadProducts() {
  try {
    const response = await fetch("/api/products");
    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "تعذر تحميل المنتجات");
    }

    availableProducts = data.products;

    loadingMessage.classList.add("hidden");

    productsCount.textContent =
      `${data.products.length} منتجات متوفرة`;

    if (data.products.length === 0) {
      productsGrid.innerHTML = `
        <div class="message">
          لا توجد منتجات حاليًا.
        </div>
      `;
      return;
    }

    productsGrid.innerHTML =
      data.products.map(createProductCard).join("");
  } catch (error) {
    loadingMessage.classList.add("hidden");
    errorMessage.classList.remove("hidden");
    errorMessage.textContent = error.message;
    productsCount.textContent = "تعذر تحميل المنتجات";
  }
}

function addToCart(productId) {
  const product = availableProducts.find(
    (item) => item.id === productId
  );

  if (!product) {
    alert("المنتج غير موجود");
    return;
  }

  if (product.stock <= 0) {
    alert("هذا المنتج غير متوفر حاليًا");
    return;
  }

  const cart = getCart();

  const existingItem = cart.find(
    (item) => item.id === productId
  );

  if (existingItem) {
    if (existingItem.quantity >= product.stock) {
      alert("لا يمكن تجاوز الكمية المتوفرة");
      return;
    }

    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      stock: product.stock,
      quantity: 1
    });
  }

  saveCart(cart);

  alert(`تمت إضافة ${product.name} إلى السلة`);
}

updateCartCount();
loadProducts();
