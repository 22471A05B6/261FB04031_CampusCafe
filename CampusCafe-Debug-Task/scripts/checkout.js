const CART_KEY = "campus_cart"; // same key used by app.js
const PROMO_CODE = "STUDENT15";
const PROMO_MIN_SUBTOTAL = 150;
const PROMO_RATE = 0.15;
const GST_RATE = 0.05;

const checkoutItemsEl = document.getElementById("checkout-items");
const subtotalEl = document.getElementById("subtotal");
const taxEl = document.getElementById("tax");
const discountEl = document.getElementById("discount");
const grandTotalEl = document.getElementById("grand-total");

const promoInput = document.getElementById("promo-input");
const applyPromoBtn = document.getElementById("apply-promo-btn");
const promoMsgEl = document.getElementById("promo-msg");

const orderForm = document.getElementById("order-form");
const studentNameInput = document.getElementById("student-name");
const rollNumberInput = document.getElementById("roll-number");
const orderMsgEl = document.getElementById("order-msg");

let cart = [];
try {
  cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
} catch (e) {
  cart = [];
}
let discountAmount = 0;

function calculateSubtotal() {
  return cart.reduce((sum, item) => sum + Number(item.price) * (item.qty || 1), 0);
}

function renderCheckout() {
  checkoutItemsEl.innerHTML = "";

  if (cart.length === 0) {
    checkoutItemsEl.innerHTML = '<li class="empty-state">No items found in your order.</li>';
  } else {
    cart.forEach((item) => {
      const li = document.createElement("li");
      li.className = "cart-row";
      li.innerHTML = `
        <span>${item.name} × ${item.qty || 1}</span>
        <span>₹${(Number(item.price) * (item.qty || 1)).toFixed(2)}</span>
      `;
      checkoutItemsEl.appendChild(li);
    });
  }

  const subtotal = calculateSubtotal();
  const tax = subtotal * GST_RATE;
  const grandTotal = Math.max(0, subtotal + tax - discountAmount);

  subtotalEl.textContent = subtotal.toFixed(2);
  taxEl.textContent = tax.toFixed(2);
  discountEl.textContent = discountAmount.toFixed(2);
  grandTotalEl.textContent = grandTotal.toFixed(2);
}

function setMsg(el, text, ok) {
  el.textContent = text;
  el.className = ok ? "msg-success" : "msg-error";
}

applyPromoBtn.addEventListener("click", () => {
  const code = promoInput.value.trim().toUpperCase();
  const subtotal = calculateSubtotal();

  if (code !== PROMO_CODE) {
    discountAmount = 0;
    setMsg(promoMsgEl, "Invalid promo code. Please try again.", false);
  } else if (subtotal < PROMO_MIN_SUBTOTAL) {
    discountAmount = 0;
    setMsg(promoMsgEl, `STUDENT15 needs a subtotal of ₹${PROMO_MIN_SUBTOTAL} or more.`, false);
  } else {
    discountAmount = subtotal * PROMO_RATE;
    setMsg(promoMsgEl, `Promo applied! You saved ₹${discountAmount.toFixed(2)}.`, true);
  }
  renderCheckout();
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = studentNameInput.value.trim();
  const roll = rollNumberInput.value.trim();

  if (cart.length === 0) {
    setMsg(orderMsgEl, "Your cart is empty. Add items from the menu first.", false);
    return;
  }
  if (!name || !roll) {
    setMsg(orderMsgEl, "Please enter both your Full Name and Roll Number.", false);
    return;
  }

  const orderId = "CC-" + Date.now().toString().slice(-6) + Math.floor(Math.random() * 90 + 10);

  localStorage.removeItem(CART_KEY);
  cart = [];
  discountAmount = 0;
  promoInput.value = "";
  promoMsgEl.textContent = "";
  renderCheckout();

  setMsg(orderMsgEl, `Thank you, ${name}! Order confirmed. Your Order ID is ${orderId}.`, true);
  orderForm.reset();
});

renderCheckout();
