
const products = [
  { id: 1, name: "Apple", price: 100, img: "Apple.jpeg"},
  { id: 2, name: "Banana", price: 50, img: "Banana.jpeg" },
  { id: 3, name: "Mango", price: 120, img: "Mango.jpeg" },
  { id: 4, name: "Orange", price: 80, img: "Orange.jpeg" },
  { id: 5, name: "Pineapple", price: 150, img: "pineapple.jpeg"},
  { id: 6, name: "Grapes", price: 90, img: "grapes.jpeg" },
  { id: 7, name: "Watermelon", price: 200, img: "watermelon.jpeg"},
  { id: 8, name: "Kiwi", price: 70, img: "kiwi.jpeg" },
  { id: 9, name: "Papaya", price: 110, img: "papaya.jpeg"}
];

const cart = [];
const productList = document.getElementById("product-list");
const cartContainer = document.getElementById("cart");
const totalDisplay = document.getElementById("total");

// Display products
function renderProducts() {
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h4>${product.name}</h4>
      <p>Rs ${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Add product to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  cart.push(product);
  renderCart();
}

// Remove product from cart by index
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

// Render cart items
function renderCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <h4>${item.name}</h4>
      <p>Rs ${item.price}</p>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartContainer.appendChild(div);
  });

  totalDisplay.innerText = total;
}

renderProducts();
