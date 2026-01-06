document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
    e.target.classList.add('active');
  });
});

// Product modal
const modal = document.getElementById("productModal");

// Store selected product
let selectedProduct = {};

// Open product modal
function openProduct(title, img, desc, price) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalImg").src = img;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("modalPrice").innerText = price;

  selectedProduct = { title, img, price };
  modal.style.display = "flex";
}

// Close modal
function closeModal() {
  modal.style.display = "none";
}

// Buy product
function buyProduct() {
  if (!selectedProduct.title) {
    alert("No product selected.");
    return;
  }

  localStorage.setItem("checkoutProduct", JSON.stringify(selectedProduct));
  window.location.href = "checkout.html";
}



// Add product to cart
function addToCart() {
  if (!selectedProduct.title) {
    alert("No product selected.");
    return;
  }

  // Get existing cart from localStorage or empty array
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Add selected product
  cart.push(selectedProduct);

  // Save back to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${selectedProduct.title} added to cart!`);
  closeModal();
}



// Toggle cart overlay visibility
function toggleCartOverlay() {
  const overlay = document.getElementById("cartOverlay");
  overlay.style.display = overlay.style.display === "flex" ? "none" : "flex";
  if (overlay.style.display === "flex") loadCartItems();
}

// Update cart count
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cartCount").innerText = cart.length;
}

// Add to Cart (update count too)
function addToCart() {
  if (!selectedProduct.title) {
    alert("No product selected.");
    return;
  }

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(selectedProduct);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${selectedProduct.title} added to cart!`);
  updateCartCount();
  closeModal();
}

// Load cart items into overlay
function loadCartItems() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItemsDiv = document.getElementById("cartItems");
  cartItemsDiv.innerHTML = "";

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("cartTotal").innerText = "";
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");
    itemDiv.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <span>${item.title} - ${item.price}</span>
      <button onclick="removeCartItem(${index})">Remove</button>
    `;
    cartItemsDiv.appendChild(itemDiv);

    const priceNum = parseFloat(item.price.replace(/₱|,/g, ''));
    total += priceNum;
  });

  document.getElementById("cartTotal").innerText = `Total: ₱${total.toLocaleString()}`;
}

// Remove a single item
function removeCartItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCartItems();
  updateCartCount();
}

// Clear all cart
function clearCart() {
  localStorage.removeItem("cart");
  loadCartItems();
  updateCartCount();
}

// Checkout
function checkoutCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  localStorage.setItem("checkoutProduct", JSON.stringify(cart));
  window.location.href = "checkout.html";
}

// Initialize count on page load
updateCartCount();

// Cart icon click
document.getElementById("cartIcon").addEventListener("click", toggleCartOverlay);
