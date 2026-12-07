const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const addButtons = document.querySelectorAll(".add-button");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

let cartItems = 0;

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cartItems++;
    cartCount.textContent = cartItems;
    button.textContent = "Added ✓";

    setTimeout(() => {
      button.textContent = "Add to cart";
    }, 900);
  });
});

cartButton.addEventListener("click", () => {
  if (cartItems === 0) {
    alert("Your cart is empty!");
  } else {
    alert("You have " + cartItems + " items in your cart.");
  }
});

function filterProducts() {
  const searchText = searchInput.value.toLowerCase().trim();
  const selectedCategory = categorySelect.value;
  let visibleProducts = 0;

  productCards.forEach((card) => {
    const name = card.dataset.name;
    const category = card.dataset.category;

    if (
      name.includes(searchText) &&
      (selectedCategory === "all" || category === selectedCategory)
    ) {
      card.style.display = "";
      visibleProducts++;
    } else {
      card.style.display = "none";
    }
  });

  noResults.style.display = visibleProducts === 0 ? "block" : "none";
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterProducts();
  document.getElementById("products").scrollIntoView();
});

searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);