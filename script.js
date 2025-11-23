var products = [
    { id: 1, name: "Breed Dog Food", price: 550, image: "./dog-food.png", category: "other" },
    { id: 2, name: "Canon EOS DSLR camera", price: 1200, image: "./camera.png", category: "tech" },
    { id: 3, name: "ASUS FHD Gaming Laptop", price: 700, image: "./laptop.png", category: "tech" },
    { id: 4, name: "Curology Product Set", price: 50, image: "./cosmetics.png", category: "other" },
    { id: 5, name: "Kids Electric Car", price: 960, image: "./car.png", category: "other" },
    { id: 6, name: "Jr. Zoom Football Cleats", price: 1160, image: "./boots.png", category: "fashion" },
    { id: 7, name: "GP11 Shooter USB Gamepad", price: 660, image: "./gamepad.png", category: "tech" },
    { id: 8, name: "Quilted Satin Jacket", price: 660, image: "./jacket.png", category: "fashion" }
];

function getBasket() {
    var b = localStorage.getItem("basket");
    if (b === null) {
        return [];
    } else {
        return JSON.parse(b);
    }
}

function saveBasket(b) {
    localStorage.setItem("basket", JSON.stringify(b));
}

function addToBasket(p, qty) {
    if (qty === undefined) {
        qty = 1;
    }

    var basket = getBasket();
    var found = null;

    for (var i = 0; i < basket.length; i++) {
        if (basket[i].id === p.id) {
            found = basket[i];
            break;
        }
    }

    if (found !== null) {
        found.quantity = found.quantity + qty;
    } else {
        basket.push({
            id: p.id,
            name: p.name,
            price: p.price,
            image: p.image,
            category: p.category,
            quantity: qty
        });
    }

    saveBasket(basket);
}

function removeFromBasket(id) {
    var basket = getBasket();
    var newBasket = [];

    for (var i = 0; i < basket.length; i++) {
        if (basket[i].id !== id) {
            newBasket.push(basket[i]);
        }
    }

    saveBasket(newBasket);
}

function updateQuantity(id, newQty) {
    if (newQty < 1) {
        removeFromBasket(id);
        return;
    }

    var basket = getBasket();
    for (var i = 0; i < basket.length; i++) {
        if (basket[i].id === id) {
            basket[i].quantity = newQty;
            break;
        }
    }
    saveBasket(basket);
}

function clearBasket() {
    localStorage.removeItem("basket");
}

var activeCategory = null;

function renderHomepageProducts() {
    var container = document.getElementById("products-container");
    if (!container) {
        return;
    }

    var filtered = [];
    if (activeCategory === null) {
        filtered = products;
    } else {
        for (var i = 0; i < products.length; i++) {
            if (products[i].category === activeCategory) {
                filtered.push(products[i]);
            }
        }
    }

    container.innerHTML = "";

    for (var j = 0; j < filtered.length; j++) {
        var p = filtered[j];
        var div = document.createElement("div");
        div.className = "border rounded-xl overflow-hidden hover:shadow-2xl transition";

        div.innerHTML =
            '<a href="product.html?id=' + p.id + '">' +
            '<img src="' + p.image + '" class="w-full h-64 object-contain bg-white p-4">' +
            '<div class="p-4">' +
            '<p class="font-medium">' + p.name + '</p>' +
            '<p class="text-red-500 font-bold text-xl">$' + p.price + '</p>' +
            '</div>' +
            '</a>' +
            '<button onclick=\'addToBasket(' +
            JSON.stringify(p) +
            ',1); event.stopPropagation();\' class="w-full bg-black text-white py-3 font-bold">Add to Basket</button>';

        container.appendChild(div);
    }
}

function setupCategoryFilter() {
    var btns = document.querySelectorAll(".category-btn");

    for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener("click", (function (btn) {
            return function () {
                var cat = btn.getAttribute("data-category");

                if (activeCategory === cat) {
                    activeCategory = null;
                    btn.classList.remove("bg-red-500", "text-white", "border-red-500");
                    btn.classList.add("border-gray-300");
                } else {
                    for (var j = 0; j < btns.length; j++) {
                        btns[j].classList.remove("bg-red-500", "text-white", "border-red-500");
                        btns[j].classList.add("border-gray-300");
                    }

                    activeCategory = cat;
                    btn.classList.remove("border-gray-300");
                    btn.classList.add("bg-red-500", "text-white", "border-red-500");
                }

                renderHomepageProducts();
            }
        })(btns[i]));
    }
}

function renderProductDetails() {
    if (!document.getElementById("product-details-container")) {
        return;
    }

    var query = location.search.substring(1);
    var parts = query.split("=");
    var id = parseInt(parts[1]);
    var p = null;

    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            p = products[i];
            break;
        }
    }

    if (p === null) {
        var err = document.getElementById("error-message");
        if (err) err.classList.remove("hidden");
        return;
    }

    document.getElementById("product-name").textContent = p.name;
    document.getElementById("product-price").textContent = "$" + p.price;
    document.getElementById("product-image").src = p.image;
    document.getElementById("thumb-image").src = p.image;

    var qty = document.getElementById("qty-input");

    document.getElementById("qty-minus").onclick = function () {
        if (Number(qty.value) > 1) {
            qty.value = Number(qty.value) - 1;
        }
    };

    document.getElementById("qty-plus").onclick = function () {
        qty.value = Number(qty.value) + 1;
    };

    document.getElementById("add-to-basket").onclick = function () {
        addToBasket(p, Number(qty.value) || 1);
        qty.value = 1;
    };
}

function renderRelatedItems() {
    var container = document.getElementById("related-items-container");
    if (!container) {
        return;
    }

    var currentId = parseInt(new URLSearchParams(location.search).get("id"));
    var related = [];
    var shuffled = products.slice();

    shuffled.sort(function () {
        return Math.random() - 0.5;
    });

    for (var i = 0; i < shuffled.length; i++) {
        if (shuffled[i].id !== currentId && related.length < 4) {
            related.push(shuffled[i]);
        }
    }

    container.innerHTML = "";

    for (var j = 0; j < related.length; j++) {
        var p = related[j];
        container.innerHTML +=
            '<a href="product.html?id=' + p.id + '" class="border rounded-xl overflow-hidden hover:shadow-xl transition">' +
            '<img src="' + p.image + '" class="w-full h-56 object-contain bg-white">' +
            '<div class="p-4">' +
            '<p class="font-medium">' + p.name + '</p>' +
            '<p class="text-red-500 font-bold">$' + p.price + '</p>' +
            '</div>' +
            '</a>';
    }
}

function renderBasket() {
    var container = document.getElementById("basket-items-container");
    if (!container) return;

    var basket = getBasket();
    var totalCount = 0;

    for (var i = 0; i < basket.length; i++) {
        totalCount += basket[i].quantity;
    }

    document.getElementById("basket-title").textContent = "Basket (" + totalCount + ")";
    container.innerHTML = "";

    var emptyMsg = document.getElementById("empty-basket-message");
    var summary = document.getElementById("basket-summary");

    if (basket.length === 0) {
        if (emptyMsg) emptyMsg.classList.remove("hidden");
        if (summary) summary.classList.add("hidden");
        return;
    }

    emptyMsg.classList.add("hidden");
    summary.classList.remove("hidden");

    for (var j = 0; j < basket.length; j++) {
        var item = basket[j];

        var div = document.createElement("div");
        div.className = "border rounded-xl overflow-hidden";

        div.innerHTML =
            '<button data-id="' + item.id + '" class="remove-btn float-right m-2 bg-red-500 text-white w-8 h-8 rounded-full">×</button>' +
            '<img src="' + item.image + '" class="w-full h-48 object-contain bg-white">' +
            '<div class="p-4">' +
            '<p class="font-medium">' + item.name + '</p>' +
            '<div class="flex items-center justify-between mt-3">' +
            '<div class="flex items-center border">' +
            '<button data-id="' + item.id + '" class="qty-minus px-3 py-1">-</button>' +
            '<input value="' + item.quantity + '" data-id="' + item.id + '" class="qty-input w-16 text-center">' +
            '<button data-id="' + item.id + '" class="qty-plus px-3 py-1">+</button>' +
            '</div>' +
            '<p class="text-red-500 font-bold">$' + (item.price * item.quantity) + '</p>' +
            '</div>' +
            '</div>';

        container.appendChild(div);
    }

    var total = 0;
    for (var t = 0; t < basket.length; t++) {
        total += basket[t].price * basket[t].quantity;
    }

    document.getElementById("total-price").textContent = "$" + total;

    var removeBtns = document.querySelectorAll(".remove-btn");
    for (var a = 0; a < removeBtns.length; a++) {
        removeBtns[a].onclick = (function (btn) {
            return function () {
                removeFromBasket(Number(btn.getAttribute("data-id")));
                renderBasket();
            };
        })(removeBtns[a]);
    }

    var plusBtns = document.querySelectorAll(".qty-plus");
    for (var cost = 0; cost < plusBtns.length; cost++) {
        plusBtns[cost].onclick = (function (btn) {
            return function () {
                var id = Number(btn.getAttribute("data-id"));
                var inp = btn.parentNode.querySelector(".qty-input");
                updateQuantity(id, Number(inp.value) + 1);
                renderBasket();
            };
        })(plusBtns[cost]);
    }

    var inputs = document.querySelectorAll(".qty-input");
    for (var d = 0; d < inputs.length; d++) {
        inputs[d].onchange = (function (inp) {
            return function () {
                updateQuantity(Number(inp.getAttribute("data-id")), Number(inp.value));
                renderBasket();
            };
        })(inputs[d]);
    }
}

document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("products-container")) {
        renderHomepageProducts();
        setupCategoryFilter();
    }

    renderProductDetails();
    renderRelatedItems();
    renderBasket();

    var clearBtn = document.getElementById("clear-all-btn");
    if (clearBtn) {
        clearBtn.onclick = function () {
            clearBasket();
            renderBasket();
        };
    }
});
