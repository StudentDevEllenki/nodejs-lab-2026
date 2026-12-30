<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport"

content="width=device-width, initial-scale=1.0">

<title>Fruit-Aisle Shopping Cart</title>

<style>

/* =========================

BASIC

========================= */

* {

margin: 0;

padding: 0;

box-sizing: border-box;

}

body {

font-family: Arial, sans-serif;

background: #f4f4f4;

}

/* =========================

NAVIGATION

========================= */

nav {

background: #2e7d32;

color: white;

padding: 20px 50px;

display: flex;

align-items: center;

justify-content: space-between;

}

nav a {

color: white;

text-decoration: none;

}

.logo {

font-size: 22px;

font-weight: bold;

}

nav ul {

display: flex;

gap: 25px;

list-style: none;

}

nav ul li {

color: white;

cursor: pointer;

}

.items-count {

background: red;

color: white;

padding: 3px 7px;

border-radius: 50%;

font-size: 12px;

}

/* =========================

FRUITS

========================= */

main {

width: 90%;

max-width: 1100px;

margin: 50px auto;

display: grid;

grid-template-columns:

repeat(4, 1fr);

gap: 25px;

}

.items {

background: white;

padding: 30px;

text-align: center;

border-radius: 12px;

box-shadow:

0 4px 10px

rgba(0, 0, 0, 0.15);

cursor: pointer;

transition: 0.3s;

}

.items:hover {

transform: translateY(-5px);

box-shadow:

0 8px 15px

rgba(0, 0, 0, 0.2);

}

.fruit {

font-size: 70px;

margin-bottom: 15px;

}

.items h2 {

margin-bottom: 10px;

}

.price {

color: #2e7d32;

font-size: 20px;

font-weight: bold;

}

/* =========================

CART

========================= */

.cart {

position: fixed;

top: 80px;

right: 20px;

width: 400px;

background: white;

padding: 25px;

border-radius: 10px;

box-shadow:

0 5px 20px

rgba(0, 0, 0, 0.3);

display: none;

z-index: 1000;

}

.cart h2 {

margin-bottom: 20px;

}

#ul {

list-style: none;

}

#ul li {

display: grid;

grid-template-columns:

1fr auto auto auto auto;

gap: 10px;

align-items: center;

padding: 12px 0;

border-bottom:

1px solid #ddd;

}

#ul button {

background: #e53935;

color: white;

border: none;

padding: 5px 8px;

border-radius: 4px;

cursor: pointer;

}

.close {

float: right;

background: #333;

color: white;

border: none;

padding: 5px 10px;

cursor: pointer;

border-radius: 4px;

}

/* =========================

MOBILE

========================= */

@media (max-width: 425px) {

nav {

flex-direction: column;

gap: 15px;

padding: 15px;

}

nav ul {

flex-wrap: wrap;

justify-content: center;

gap: 15px;

}

main {

grid-template-columns: 1fr;

margin: 30px auto;

}

.cart {

width: 90%;

height: 90vh;

top: 5%;

left: 5%;

right: auto;

overflow-y: auto;

}

#ul li {

grid-template-columns: 1fr;

}

}

/* =========================

TABLET

========================= */

@media (min-width: 426px)

and (max-width: 1023px) {

main {

grid-template-columns:

repeat(2, 1fr);

}

.cart {

width: 90%;

height: 90vh;

top: 5%;

left: 5%;

right: auto;

overflow-y: auto;

}

}

/* =========================

DESKTOP

========================= */

@media (min-width: 1024px) {

main {

grid-template-columns:

repeat(4, 1fr);

}

}

</style>

</head>

<body>

<!-- =========================

NAVIGATION

========================= -->

<nav>

<div class="logo">

🍎 Fruit-Aisle

</div>

<ul>

<li>

<a href="#">

Home

</a>

</li>

<li>

<a href="#">

Signup

</a>

</li>

<li>

<a href="#">

Login

</a>

</li>

<li onclick="openCart()">

🛒 Cart

<span class="items-count">

0

</span>

</li>

</ul>

</nav>

<!-- =========================

FRUIT ITEMS

========================= -->

<main>

<div class="items"

data-item="Apples"

data-price="100">

<div class="fruit">

🍎

</div>

<h2>

Apples

</h2>

<p class="price">

₹100

</p>

</div>

<div class="items"

data-item="Lemons"

data-price="200">

<div class="fruit">

🍋

</div>

<h2>

Lemons

</h2>

<p class="price">

₹200

</p>

</div>

<div class="items"

data-item="Strawberries"

data-price="300">

<div class="fruit">

🍓

</div>

<h2>

Strawberries

</h2>

<p class="price">

₹300

</p>

</div>

<div class="items"

data-item="Bananas"

data-price="400">

<div class="fruit">

🍌

</div>

<h2>

Bananas

</h2>

<p class="price">

₹400

</p>

</div>

</main>

<!-- =========================

CART

========================= -->

<div class="cart" id="cart">

<button class="close"

onclick="openCart()">

X

</button>

<h2>

🛒 Shopping Cart

</h2>

<ul id="ul"></ul>

</div>

<!-- =========================

JAVASCRIPT

========================= -->

<script>

var food_cart = [];

var items =

document.querySelectorAll(".items");

var top_items_count =

document.querySelector(".items-count");

/* Load saved cart */

var savedCart =

localStorage.getItem("food_cart");

if (savedCart) {

food_cart =

JSON.parse(savedCart);

}

/* =========================

CLICK ON FRUIT

========================= */

for (let i = 0;

i < items.length;

i++) {

items[i].onclick = function(e) {

var itemName =

e.currentTarget.dataset.item;

var price =

Number(

e.currentTarget.dataset.price

);

addToCart(

itemName,

price,

1

);

};

}

/* =========================

ADD TO CART

========================= */

function addToCart(

itemName,

price,

qty

) {

for (

var i = 0;

i < food_cart.length;

i++

) {

if (

food_cart[i].Product

=== itemName

) {

food_cart[i].Qty += qty;

saveCart();

showCart();

return;

}

}

food_cart.push({

Product: itemName,

Price: price,

Qty: qty

});

saveCart();

showCart();

}

/* =========================

DISPLAY CART

========================= */

function showCart() {

var ul =

document.querySelector("#ul");

ul.innerHTML = "";

food_cart.forEach(

function(item, i) {

var li =

document.createElement(

"li"

);

li.innerHTML = `

<span>

${item.Product}

</span>

<span>

₹${item.Price}

</span>

<span>

Qty: ${item.Qty}

</span>

<span>

₹${item.Qty * item.Price}

</span>

<button

onclick="deleteItem(${i})">

Delete

</button>

`;

ul.appendChild(li);

}

);

top_items_count.innerHTML =

food_cart.length;

}

/* =========================

DELETE ITEM

========================= */

function deleteItem(index) {

food_cart.splice(index, 1);

saveCart();

showCart();

}

/* =========================

SAVE CART

========================= */

function saveCart() {

localStorage.setItem(

"food_cart",

JSON.stringify(food_cart)

);

}

/* =========================

OPEN / CLOSE CART

========================= */

function openCart() {

var cart =

document.getElementById("cart");

if (

cart.style.display === "block"

) {

cart.style.display = "none";

} else {

cart.style.display = "block";

}

}

/* Show saved items */

showCart();

</script>

</body>

</html>