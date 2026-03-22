
// script.js
const products = [
  {
    name: "Stylish Shoes",
    price: "$50",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    name: "Smart Watch",
    price: "$120",
    image: "robin.png"
  },
  {
    name: "Headphones",
    price: "$80",
    image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439"
  },
  {
    name: "Backpack",
    price: "$40",
    image: "harun.png"
  }
];

const container = document.getElementById('productContainer');

products.forEach(product => {
  const card = document.createElement('div');
  card.classList.add('card');

  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="card-content">
      <h3>${product.name}</h3>
      <p class="price">${product.price}</p>
      <button onclick="addToCart('${product.name}')">Add to Cart</button>
    </div>
  `;

  container.appendChild(card);
});

function addToCart(productName) {
  alert(productName + " added to cart!");
}
