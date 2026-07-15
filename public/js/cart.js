const cartItemsElement = document.getElementById("cart-items");
const cartLayoutElement = document.getElementById("cart-layout");
const emptyCartElement = document.getElementById("empty-cart");
const cartCountElement = document.getElementById("cart-count");
const summaryQuantityElement =
  document.getElementById("summary-quantity");
const summaryTotalElement =
  document.getElementById("summary-total");
const clearCartButton =
  document.getElementById("clear-cart-button");
const checkoutButton =
  document.getElementById("checkout-button");

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("storeCart")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("storeCart", JSON.stringify(cart));
  renderCart();
}

function formatPrice(price) {
  return new Intl.NumberFormat("ar", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(price);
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

function increaseQuantity(productId) {
  const cart = getCart();

  const item = cart.find(
    (product) => product.id === productId
  );

  if (!item) {
    return;
  }

  if (item.quantity >= item.stock) {
    alert("وصلت إلى أقصى كمية متوفرة");
    return;
  }

  item.quantity += 1;
  saveCart(cart);
}

function decreaseQuantity(productId) {
  const cart = getCart();

  const item = cart.find(
    (product) => product.id === productId
  );

  if (!item) {
    return;
  }

  item.quantity -= 1;

  const updatedCart = cart.filter(
    (product) => product.quantity > 0
  );

  saveCart(updatedCart);
}

function removeItem(productId) {
  const cart = getCart();

  const updatedCart = cart.filter(
    (product) => product.id !== productId
  );

  saveCart(updatedCart);
}

function createCartItem(item) {
  const itemTotal = item.price * item.quantity;

  return `
    <article class="cart-item">
      <div class="cart-item-image">
        ${getProductIcon(item.name)}
      </div>

      <div class="cart-item-details">
        <h3>${item.name}</h3>

        <p>
          سعر القطعة:
          ${formatPrice(item.price)} دولار
        </p>

        <div class="quantity-controls">
          <button
            type="button"
            onclick="increaseQuantity(${item.id})"
          >
            +
          </button>

          <span>${item.quantity}</span>

          <button
            type="button"
            onclick="decreaseQuantity(${item.id})"
          >
            −
          </button>
        </div>
      </div>

      <div class="cart-item-actions">
        <strong>
          ${formatPrice(itemTotal)} دولار
        </strong>

        <button
          type="button"
          class="remove-button"
          onclick="removeItem(${item.id})"
        >
          حذف
        </button>
      </div>
    </article>
  `;
}

function renderCart() {
  const cart = getCart();

  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  cartCountElement.textContent = totalQuantity;
  summaryQuantityElement.textContent = totalQuantity;
  summaryTotalElement.textContent =
    `${formatPrice(totalPrice)} دولار`;

  if (cart.length === 0) {
    cartLayoutElement.classList.add("hidden");
    emptyCartElement.classList.remove("hidden");
    return;
  }

  cartLayoutElement.classList.remove("hidden");
  emptyCartElement.classList.add("hidden");

  cartItemsElement.innerHTML =
    cart.map(createCartItem).join("");
}

clearCartButton.addEventListener("click", () => {
  const confirmed = confirm(
    "هل أنت متأكد من إفراغ سلة المشتريات؟"
  );

  if (!confirmed) {
    return;
  }

  localStorage.removeItem("storeCart");
  renderCart();
});

checkoutButton.addEventListener("click", () => {
  const cart = getCart();

  if (cart.length === 0) {
    alert("السلة فارغة");
    return;
  }

  alert(
    "سيتم إنشاء صفحة بيانات العميل وإتمام الطلب في المرحلة القادمة"
  );
});

renderCart();
