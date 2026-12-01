/* =========================================
   FOOD DATA
========================================= */

const foods = [

    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        rating: 4.7,
        emoji: "🍕",
        description: "Classic cheese pizza with fresh tomato sauce."
    },

    {
        id: 2,
        name: "Cheese Burger",
        category: "Burger",
        price: 199,
        rating: 4.6,
        emoji: "🍔",
        description: "Juicy burger with cheese and fresh vegetables."
    },

    {
        id: 3,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 299,
        rating: 4.8,
        emoji: "🍛",
        description: "Aromatic basmati rice with delicious spices."
    },

    {
        id: 4,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 149,
        rating: 4.5,
        emoji: "🍰",
        description: "Soft and delicious chocolate cake."
    },

    {
        id: 5,
        name: "Cold Coffee",
        category: "Drinks",
        price: 129,
        rating: 4.4,
        emoji: "🥤",
        description: "Refreshing chilled coffee with creamy foam."
    },

    {
        id: 6,
        name: "Veg Pizza",
        category: "Pizza",
        price: 229,
        rating: 4.5,
        emoji: "🍕",
        description: "Fresh vegetables and cheese on crispy pizza."
    },

    {
        id: 7,
        name: "Classic Burger",
        category: "Burger",
        price: 179,
        rating: 4.3,
        emoji: "🍔",
        description: "Classic burger with fresh lettuce and sauce."
    },

    {
        id: 8,
        name: "Gulab Jamun",
        category: "Dessert",
        price: 99,
        rating: 4.6,
        emoji: "🍮",
        description: "Soft and sweet Indian dessert."
    }

];


/* =========================================
   VARIABLES
========================================= */

let cart = [];

let selectedCategory = "All";


/* =========================================
   DOM ELEMENTS
========================================= */

const foodContainer =
    document.getElementById("foodContainer");

const searchInput =
    document.getElementById("searchInput");

const cartCount =
    document.getElementById("cartCount");

const cartItems =
    document.getElementById("cartItems");

const cartTotal =
    document.getElementById("cartTotal");

const cartPanel =
    document.getElementById("cartPanel");

const overlay =
    document.getElementById("overlay");

const cartBtn =
    document.getElementById("cartBtn");

const closeCart =
    document.getElementById("closeCart");

const checkoutBtn =
    document.getElementById("checkoutBtn");

const checkoutModal =
    document.getElementById("checkoutModal");

const closeModal =
    document.getElementById("closeModal");

const checkoutForm =
    document.getElementById("checkoutForm");

const themeBtn =
    document.getElementById("themeBtn");


/* =========================================
   DISPLAY FOOD
========================================= */

function displayFoods(foodList) {

    foodContainer.innerHTML = "";

    if (foodList.length === 0) {

        foodContainer.innerHTML = `
            <p class="empty-cart">
                No food items found.
            </p>
        `;

        return;
    }


    foodList.forEach(function(food) {

        const card = document.createElement("div");

        card.classList.add("food-card");


        card.innerHTML = `

            <div class="food-image">
                ${food.emoji}
            </div>

            <div class="food-info">

                <h3>
                    ${food.name}
                </h3>

                <p class="food-description">
                    ${food.description}
                </p>

                <div class="food-bottom">

                    <span class="price">
                        ₹${food.price}
                    </span>

                    <span class="rating">
                        ⭐ ${food.rating}
                    </span>

                </div>

                <button
                    class="add-btn"
                    onclick="addToCart(${food.id})">

                    Add to Cart

                </button>

            </div>
        `;


        foodContainer.appendChild(card);

    });

}


/* =========================================
   FILTER FOOD
========================================= */

function filterFoods() {

    const searchText =
        searchInput.value.toLowerCase();


    let filteredFoods = foods.filter(function(food) {

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;


        const matchesSearch =
            food.name.toLowerCase()
                .includes(searchText);


        return matchesCategory && matchesSearch;

    });


    displayFoods(filteredFoods);


    document.getElementById("foodResult").textContent =
        `Showing ${filteredFoods.length} food item(s)`;

}


/* =========================================
   CATEGORY BUTTONS
========================================= */

const categoryButtons =
    document.querySelectorAll(".category");


categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        selectedCategory =
            button.dataset.category;


        filterFoods();

    });

});


/* =========================================
   SEARCH
========================================= */

searchInput.addEventListener(
    "input",
    filterFoods
);


/* =========================================
   ADD TO CART
========================================= */

function addToCart(foodId) {

    const food =
        foods.find(function(item) {

            return item.id === foodId;

        });


    const existingItem =
        cart.find(function(item) {

            return item.id === foodId;

        });


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            ...food,

            quantity: 1

        });

    }


    updateCart();


    alert(`${food.name} added to cart!`);

}


/* =========================================
   UPDATE CART
========================================= */

function updateCart() {

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;

    }


    cart.forEach(function(item) {

        const cartItem =
            document.createElement("div");


        cartItem.classList.add("cart-item");


        cartItem.innerHTML = `

            <div class="cart-item-image">
                ${item.emoji}
            </div>

            <div class="cart-item-info">

                <h4>
                    ${item.name}
                </h4>

                <p>
                    ₹${item.price}
                </p>

                <div class="quantity">

                    <button
                        onclick="decreaseQuantity(${item.id})">
                        -
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                </div>

            </div>

            <button
                class="remove-btn"
                onclick="removeFromCart(${item.id})">

                Remove

            </button>
        `;


        cartItems.appendChild(cartItem);

    });


    updateCartTotal();

}


/* =========================================
   INCREASE QUANTITY
========================================= */

function increaseQuantity(foodId) {

    const item =
        cart.find(function(item) {

            return item.id === foodId;

        });


    if (item) {

        item.quantity++;

    }


    updateCart();

}


/* =========================================
   DECREASE QUANTITY
========================================= */

function decreaseQuantity(foodId) {

    const item =
        cart.find(function(item) {

            return item.id === foodId;

        });


    if (!item) {
        return;
    }


    if (item.quantity > 1) {

        item.quantity--;

    } else {

        removeFromCart(foodId);

        return;

    }


    updateCart();

}


/* =========================================
   REMOVE FROM CART
========================================= */

function removeFromCart(foodId) {

    cart =
        cart.filter(function(item) {

            return item.id !== foodId;

        });


    updateCart();

}


/* =========================================
   CART TOTAL
========================================= */

function updateCartTotal() {

    let total = 0;

    let quantity = 0;


    cart.forEach(function(item) {

        total +=
            item.price * item.quantity;

        quantity +=
            item.quantity;

    });


    cartTotal.textContent =
        `₹${total}`;


    cartCount.textContent =
        quantity;

}


/* =========================================
   OPEN CART
========================================= */

cartBtn.addEventListener(
    "click",
    function() {

        cartPanel.classList.add("open");

        overlay.classList.add("show");

    }
);


/* =========================================
   CLOSE CART
========================================= */

function closeCartPanel() {

    cartPanel.classList.remove("open");

    overlay.classList.remove("show");

}


closeCart.addEventListener(
    "click",
    closeCartPanel
);


overlay.addEventListener(
    "click",
    closeCartPanel
);


/* =========================================
   CHECKOUT
========================================= */

checkoutBtn.addEventListener(
    "click",
    function() {

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;

        }


        checkoutModal.classList.add("show");

    }
);


/* =========================================
   CLOSE CHECKOUT MODAL
========================================= */

closeModal.addEventListener(
    "click",
    function() {

        checkoutModal.classList.remove("show");

    }
);


/* =========================================
   PLACE ORDER
========================================= */

checkoutForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document.getElementById(
                "customerName"
            ).value;


        alert(
            `Thank you ${name}! Your order has been placed successfully.`
        );


        cart = [];


        updateCart();


        checkoutModal.classList.remove(
            "show"
        );


        closeCartPanel();


        checkoutForm.reset();

    }
);


/* =========================================
   DARK MODE
========================================= */

themeBtn.addEventListener(
    "click",
    function() {

        document.body.classList.toggle(
            "dark"
        );


        if (
            document.body.classList.contains("dark")
        ) {

            themeBtn.textContent = "☀️";

        } else {

            themeBtn.textContent = "🌙";

        }

    }
);


/* =========================================
   SCROLL TO FOOD
========================================= */

function scrollToFood() {

    document.getElementById("food")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================
   INITIAL DISPLAY
========================================= */

displayFoods(foods);

updateCart();