var foodCart = [];

function loadCart() {
  var savedCart = localStorage.getItem("food_cart");

  if (!savedCart) {
    return;
  }

  try {
    var parsedCart = JSON.parse(savedCart);
    if (Array.isArray(parsedCart)) {
      foodCart = parsedCart;
    }
  } catch (error) {
    localStorage.removeItem("food_cart");
  }
}

function saveCart() {
  localStorage.setItem("food_cart", JSON.stringify(foodCart));
}

function addToCart(itemName, price, quantity) {
  var existingItem = null;

  for (var i = 0; i < foodCart.length; i++) {
    if (foodCart[i].Product === itemName) {
      existingItem = foodCart[i];
      break;
    }
  }

  if (existingItem) {
    existingItem.Qty += quantity;
  } else {
    foodCart.push({
      Product: itemName,
      Price: price,
      Qty: quantity
    });
  }

  saveCart();
  showCart();
}

function deleteItem(index) {
  foodCart.splice(index, 1);
  saveCart();
  showCart();
}

function showCart() {
  var cartItems = document.querySelector("#ul");
  var countElement = document.querySelector(".items-count");

  if (!cartItems) {
    return;
  }

  cartItems.innerHTML = "";

  var totalQuantity = 0;

  foodCart.forEach(function(item, index) {
    var row = document.createElement("li");
    var price = Number(item.Price) || 0;
    var quantity = Number(item.Qty) || 0;
    var lineTotal = price * quantity;

    totalQuantity += quantity;

    var name = document.createElement("span");
    name.textContent = item.Product;

    var unitPrice = document.createElement("span");
    unitPrice.textContent = "\u20B9" + price;

    var quantityLabel = document.createElement("span");
    quantityLabel.textContent = "Qty: " + quantity;

    var total = document.createElement("span");
    total.textContent = "\u20B9" + lineTotal;

    var deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.addEventListener("click", function() {
      deleteItem(index);
    });

    row.append(name, unitPrice, quantityLabel, total, deleteButton);
    cartItems.appendChild(row);
  });

  if (countElement) {
    countElement.textContent = totalQuantity;
  }
}

function openCart() {
  var cart = document.getElementById("cart");

  if (!cart) {
    return;
  }

  if (cart.style.display === "block") {
    cart.style.display = "none";
  } else {
    cart.style.display = "block";
  }
}

document.addEventListener("DOMContentLoaded", function() {
  loadCart();

  var items = document.querySelectorAll(".items");

  for (var i = 0; i < items.length; i++) {
    items[i].onclick = function(event) {
      var itemElement = event.currentTarget;
      var itemName = itemElement.dataset.item;
      var price = Number(itemElement.dataset.price);

      addToCart(itemName, price, 1);
    };
  }

  showCart();
});
