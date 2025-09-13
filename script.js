// Product data
const products = [
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
    price: 199.99,
    image: "/wireless-bluetooth-headphones.png",
    category: "electronics",
    rating: 4.5,
    reviews: 128,
  },
  {
    id: "2",
    name: "Organic Cotton T-Shirt",
    description: "Comfortable and sustainable organic cotton t-shirt available in multiple colors.",
    price: 29.99,
    image: "/organic-cotton-t-shirt.png",
    category: "clothing",
    rating: 4.2,
    reviews: 89,
  },
  {
    id: "3",
    name: "JavaScript: The Complete Guide",
    description: "Comprehensive guide to modern JavaScript programming with practical examples.",
    price: 49.99,
    image: "/javascript-programming-book.png",
    category: "books",
    rating: 4.8,
    reviews: 256,
  },
  {
    id: "4",
    name: "Smart Home Security Camera",
    description: "1080p HD security camera with night vision and mobile app integration.",
    price: 89.99,
    image: "/smart-security-camera.png",
    category: "electronics",
    rating: 4.3,
    reviews: 167,
  },
  {
    id: "5",
    name: "Yoga Mat Premium",
    description: "Non-slip premium yoga mat with extra cushioning for comfortable practice.",
    price: 39.99,
    image: "/premium-yoga-mat.png",
    category: "sports",
    rating: 4.6,
    reviews: 203,
  },
  {
    id: "6",
    name: "Ceramic Plant Pot Set",
    description: "Beautiful set of 3 ceramic plant pots perfect for indoor gardening.",
    price: 24.99,
    image: "/ceramic-plant-pots.png",
    category: "home",
    rating: 4.4,
    reviews: 94,
  },
  {
    id: "7",
    name: "Natural Face Moisturizer",
    description: "Organic face moisturizer with hyaluronic acid and vitamin E for all skin types.",
    price: 34.99,
    image: "/natural-face-moisturizer.png",
    category: "beauty",
    rating: 4.7,
    reviews: 312,
  },
  {
    id: "8",
    name: "Mechanical Gaming Keyboard",
    description: "RGB backlit mechanical keyboard with blue switches for gaming and typing.",
    price: 129.99,
    image: "/placeholder-4wapi.png",
    category: "electronics",
    rating: 4.5,
    reviews: 445,
  },
  {
    id: "9",
    name: "Denim Jacket Classic",
    description: "Timeless denim jacket made from premium denim with a comfortable fit.",
    price: 79.99,
    image: "/classic-denim-jacket.png",
    category: "clothing",
    rating: 4.3,
    reviews: 156,
  },
  {
    id: "10",
    name: "Cooking Essentials Cookbook",
    description: "Learn fundamental cooking techniques with over 200 tested recipes.",
    price: 32.99,
    image: "/cooking-essentials-cookbook.png",
    category: "books",
    rating: 4.6,
    reviews: 189,
  },
  {
    id: "11",
    name: "Resistance Bands Set",
    description: "Complete set of resistance bands with different resistance levels for home workouts.",
    price: 19.99,
    image: "/resistance-bands-set.png",
    category: "sports",
    rating: 4.4,
    reviews: 278,
  },
  {
    id: "12",
    name: "Essential Oil Diffuser",
    description: "Ultrasonic aromatherapy diffuser with LED lights and timer settings.",
    price: 45.99,
    image: "/essential-oil-diffuser.png",
    category: "home",
    rating: 4.5,
    reviews: 167,
  },
];

// Categories
const categories = [
  { id: "all", name: "All Products" },
  { id: "electronics", name: "Electronics" },
  { id: "clothing", name: "Clothing" },
  { id: "books", name: "Books" },
  { id: "home", name: "Home & Garden" },
  { id: "sports", name: "Sports" },
  { id: "beauty", name: "Beauty" },
];

// State
let searchQuery = "";
let selectedCategory = "all";
let priceRange = [0, 1000];
let sortBy = "name";
let viewMode = "grid"; // "grid" or "list"
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// DOM elements
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const gridViewBtn = document.getElementById("gridViewBtn");
const listViewBtn = document.getElementById("listViewBtn");
const categoryButtons = document.getElementById("categoryButtons");
const priceRangeMin = document.getElementById("priceRangeMin");
const priceRangeMax = document.getElementById("priceRangeMax");
const priceMinValue = document.getElementById("priceMinValue");
const priceMaxValue = document.getElementById("priceMaxValue");
const productContainer = document.getElementById("productContainer");
const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");

// Initialize
function init() {
  renderCategoryButtons();
  updatePriceRangeDisplay();
  updateCounts();
  renderProducts();
  setupEventListeners();
}

function setupEventListeners() {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  sortSelect.addEventListener("change", (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  gridViewBtn.addEventListener("click", () => {
    viewMode = "grid";
    gridViewBtn.classList.add("active");
    listViewBtn.classList.remove("active");
    productContainer.className = "product-grid";
    renderProducts();
  });

  listViewBtn.addEventListener("click", () => {
    viewMode = "list";
    listViewBtn.classList.add("active");
    gridViewBtn.classList.remove("active");
    productContainer.className = "product-list";
    renderProducts();
  });

  priceRangeMin.addEventListener("input", (e) => {
    priceRange[0] = parseInt(e.target.value);
    updatePriceRangeDisplay();
    renderProducts();
  });

  priceRangeMax.addEventListener("input", (e) => {
    priceRange[1] = parseInt(e.target.value);
    updatePriceRangeDisplay();
    renderProducts();
  });
}

function renderCategoryButtons() {
  categoryButtons.innerHTML = "";
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.textContent = category.name;
    button.className = selectedCategory === category.id ? "active" : "";
    button.addEventListener("click", () => {
      selectedCategory = category.id;
      document.querySelectorAll("#categoryButtons button").forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      renderProducts();
    });
    categoryButtons.appendChild(button);
  });
}

function updatePriceRangeDisplay() {
  priceMinValue.textContent = `₹${priceRange[0]}`;
  priceMaxValue.textContent = `₹${priceRange[1]}`;
}

function updateCounts() {
  cartCount.textContent = cart.length;
  wishlistCount.textContent = wishlist.length;
}

function filterAndSortProducts() {
  let filtered = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesSearch && matchesCategory && matchesPrice;
  });

  filtered.sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "name":
      default:
        return a.name.localeCompare(b.name);
    }
  });

  return filtered;
}

function renderProducts() {
  const filteredProducts = filterAndSortProducts();
  productContainer.innerHTML = "";

  if (filteredProducts.length === 0) {
    productContainer.innerHTML = "<p>No products found matching your criteria.</p>";
    return;
  }

  filteredProducts.forEach((product) => {
    const productElement = createProductElement(product);
    productContainer.appendChild(productElement);
  });
}

function createProductElement(product) {
  const isInWishlist = wishlist.some((item) => item.id === product.id);

  if (viewMode === "list") {
    const item = document.createElement("div");
    item.className = "product-list-item product-card";

    item.innerHTML = `
      <img src="${product.image || "/placeholder.svg"}" alt="${product.name}" class="product-image">
      <div class="product-content">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-rating">
          ${createStars(product.rating)}
          <span>(${product.rating})</span>
        </div>
        <p class="product-price">₹${product.price}</p>
        <div class="product-actions">
          <button class="btn btn-secondary wishlist-btn ${isInWishlist ? "active" : ""}" onclick="toggleWishlist('${product.id}')">
            ♥
          </button>
          <button class="btn btn-primary" onclick="addToCart('${product.id}')">Add to Cart</button>
        </div>
      </div>
    `;

    return item;
  } else {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div style="position: relative;">
        <img src="${product.image || "/placeholder.svg"}" alt="${product.name}" class="product-image">
        <button class="wishlist-btn ${isInWishlist ? "active" : ""}" onclick="toggleWishlist('${product.id}')">
          ♥
        </button>
      </div>
      <div class="product-content">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-rating">
          ${createStars(product.rating)}
          <span>(${product.rating})</span>
        </div>
        <p class="product-price">₹${product.price}</p>
        <button class="btn btn-primary" onclick="addToCart('${product.id}')" style="width: 100%;">Add to Cart</button>
      </div>
    `;

    return card;
  }
}

function createStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += `<span class="star ${i <= Math.floor(rating) ? "filled" : ""}">★</span>`;
  }
  return stars;
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (product && !cart.some((item) => item.id === productId)) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCounts();
    alert(`${product.name} added to cart!`);
  }
}

function toggleWishlist(productId) {
  const product = products.find((p) => p.id === productId);
  const index = wishlist.findIndex((item) => item.id === productId);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(product);
  }
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateCounts();
  renderProducts();
}

// Initialize the app
init();
