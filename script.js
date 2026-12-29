// Global scope
var canteenName = "Campus Canteen";
let cartItems = 0;
const gstRate = 5;

// Variable and scope demonstration
function exploreScope() {

    // Function scope
    let foodItem = "Veg Fried Rice";
    let price = 80;
    let quantity = 2;

    let total = price * quantity;

    // Block scope
    let blockMessage = "";

    if (quantity > 0) {
        let discount = 10;
        const tax = 5;

        blockMessage = `Discount: ${discount}, Tax: ${tax}%`;
    }

    // Lexical scope
    function displayTotal() {
        console.log("Total: ₹" + total);
    }

    displayTotal();

    // Display in browser console
    console.log("Canteen:", canteenName);
    console.log("Cart items:", cartItems);
    console.log("GST rate:", gstRate);
    console.log("Food:", foodItem);
    console.log("Price:", price);
    console.log("Quantity:", quantity);
    console.log(blockMessage);

    // Display on website
    document.getElementById("scopeOutput").textContent =
        `Canteen: ${canteenName}
Food: ${foodItem}
Price: ₹${price}
Quantity: ${quantity}
Total: ₹${total}
GST Rate: ${gstRate}%
${blockMessage}`;
}

// Connect button to function
document.getElementById("scopeBtn")
    .addEventListener("click", exploreScope);

// 1. Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declarationBtn")
    .addEventListener("click", function () {
        let total = calculateTotal(80, 2);

        document.getElementById("functionOutput")
            .textContent = "Total: ₹" + total;

        console.log("Total:", total);
    });


// 2. Function Expression
const calculateGST = function (amount) {
    return amount * 0.05;
};

document.getElementById("expressionBtn")
    .addEventListener("click", function () {
        let gst = calculateGST(500);

        document.getElementById("functionOutput")
            .textContent = "GST: ₹" + gst;
    });


// 3. Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

document.getElementById("arrowBtn")
    .addEventListener("click", function () {
        let discount = calculateDiscount(500);

        document.getElementById("functionOutput")
            .textContent = "Discount: ₹" + discount;
    });


// 4. Anonymous Function
document.getElementById("anonymousBtn")
    .addEventListener("click", function () {
        document.getElementById("functionOutput")
            .textContent = "Anonymous function executed!";
    });


// 5. Immediately Invoked Function Expression
(function () {
    console.log("Canteen Application Initialized");
})();

document.getElementById("iifeBtn")
    .addEventListener("click", function () {
        (function () {
            document.getElementById("functionOutput")
                .textContent = "IIFE executed successfully!";
        })();
    });


// JavaScript Events

const mouseBtn = document.getElementById("mouseBtn");
const eventOutput = document.getElementById("eventOutput");

// Mouse click
mouseBtn.addEventListener("click", function () {
    eventOutput.textContent = "Mouse clicked!";
});

// Double click
mouseBtn.addEventListener("dblclick", function () {
    eventOutput.textContent = "Mouse double-clicked!";
});

// Mouse enters button
mouseBtn.addEventListener("mouseover", function () {
    mouseBtn.style.backgroundColor = "orange";
});

// Mouse leaves button
mouseBtn.addEventListener("mouseout", function () {
    mouseBtn.style.backgroundColor = "";
});

// Mouse pressed
mouseBtn.addEventListener("mousedown", function () {
    eventOutput.textContent = "Mouse button pressed!";
});

// Mouse released
mouseBtn.addEventListener("mouseup", function () {
    eventOutput.textContent = "Mouse button released!";
});

// Keyboard events
const keyInput = document.getElementById("keyInput");

keyInput.addEventListener("keydown", function (event) {
    eventOutput.textContent = "Key pressed: " + event.key;
});

keyInput.addEventListener("keyup", function (event) {
    console.log("Key released:", event.key);
});

keyInput.addEventListener("input", function () {
    console.log("Current text:", keyInput.value);
});

// Form events
const demoForm = document.getElementById("demoForm");
const studentName = document.getElementById("studentName");

studentName.addEventListener("focus", function () {
    studentName.style.borderColor = "green";
});

studentName.addEventListener("blur", function () {
    studentName.style.borderColor = "#ccc";
});

demoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    eventOutput.textContent =
        "Form submitted! Name: " + studentName.value;
});

// Page loaded
document.addEventListener("DOMContentLoaded", function () {
    console.log("Canteen page is ready!");
});

// Window resized
window.addEventListener("resize", function () {
    console.log("Window width:", window.innerWidth);
});

// Step 6: JavaScript Event Triggers

const triggerOutput = document.getElementById("triggerOutput");

// 1. Inline Event Handling
function showTriggerMessage() {
    triggerOutput.textContent = "Inline event executed!";
}


// 2. DOM Event Property
document.getElementById("propertyBtn").onclick = function () {
    triggerOutput.textContent = "DOM event property executed!";
};


// 3. addEventListener()
const triggerBtn = document.getElementById("triggerBtn");

function handleTriggerClick() {
    triggerOutput.textContent = "Event listener executed!";
}

triggerBtn.addEventListener("click", handleTriggerClick);


// 4. removeEventListener()
document.getElementById("removeListenerBtn")
    .addEventListener("click", function () {

        triggerBtn.removeEventListener("click", handleTriggerClick);

        triggerOutput.textContent = "Event listener removed!";
    });


// 5. dispatchEvent() with a custom cart event
const cartUpdateEvent = new Event("itemAdded");

document.addEventListener("itemAdded", function () {
    triggerOutput.textContent = "Cart updated automatically!";
    console.log("Item added to cart");
});


// 6. click() - Automatically trigger a button
document.getElementById("autoAddBtn")
    .addEventListener("click", function () {

        document.dispatchEvent(cartUpdateEvent);
    });


// 7. CustomEvent()
document.addEventListener("orderPlaced", function (event) {

    triggerOutput.textContent =
        "Order ID: " + event.detail.orderId +
        "\nStatus: " + event.detail.status;
});

document.getElementById("customEventBtn")
    .addEventListener("click", function () {

        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: 101,
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);
    });

document.getElementById("autoAddBtn")
    .addEventListener("click", function () {

        triggerBtn.click();
        document.dispatchEvent(cartUpdateEvent);
    });


// Step 7: JavaScript Popup Boxes

const popupOutput = document.getElementById("popupOutput");

// 1. Alert Box
document.getElementById("alertBtn")
    .addEventListener("click", function () {

        alert("Order placed successfully!");

        popupOutput.textContent = "Alert box displayed!";
    });


// 2. Confirm Box
document.getElementById("confirmBtn")
    .addEventListener("click", function () {

        let result = confirm("Do you want to place the order?");

        if (result) {
            popupOutput.textContent = "Order Confirmed!";
        } else {
            popupOutput.textContent = "Order Cancelled!";
        }
    });


// 3. Prompt Box
document.getElementById("promptBtn")
    .addEventListener("click", function () {

        let customerName = prompt("Enter your name:");

        if (customerName === null) {
            popupOutput.textContent = "Name entry cancelled.";
        } else if (customerName.trim() === "") {
            popupOutput.textContent = "Please enter a name.";
        } else {
            popupOutput.textContent =
                "Welcome, " + customerName.trim() + "!";
        }
    });



// Step 8: Campus Canteen Ordering System

const foods = [
    {
        name: "Veg Fried Rice",
        price: 80,
        image: "images/veg-fried-rice.jpg"
    },
    {
        name: "Chicken Biryani",
        price: 150,
        image: "images/chicken-biryani.jpg"
    },
    {
        name: "Masala Dosa",
        price: 60,
        image: "images/masala-dosa.jpg"
    },
    {
        name: "Sandwich",
        price: 50,
        image: "images/sandwich.jpg"
    },
    {
        name: "Fresh Juice",
        price: 40,
        image: "images/fresh-juice.jpg"
    }
];

const canteenCart = [];

function displayFoodMenu(search = "") {
    const menu = document.getElementById("foodMenu");
    menu.replaceChildren();

    foods.forEach(function (food) {
        if (!food.name.toLowerCase().includes(search.toLowerCase())) {
            return;
        }

        const card = document.createElement("div");
        card.className = "food-card";
        const img = document.createElement("img");
        img.src = food.image;
        img.alt = food.name;
        img.className = "food-image";

        const title = document.createElement("h3");
        title.textContent = food.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + food.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.addEventListener("click", function () {
            addFoodToCart(food);
        });

        card.append(img, title, price, button);
        menu.appendChild(card);

        if (typeof VanillaTilt !== "undefined") {
            VanillaTilt.init(card, {
                max: 8,
                speed: 1000,
                glare: true,
                "max-glare": 0.5
            });
        }
    });
}

function addFoodToCart(food) {
    const existing = canteenCart.find(function (item) {
        return item.name === food.name;
    });

    if (existing) {
        existing.quantity++;
    } else {
        canteenCart.push({
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    document.dispatchEvent(new CustomEvent("canteenCartUpdated"));
}

function changeQuantity(index, amount) {
    canteenCart[index].quantity += amount;

    if (canteenCart[index].quantity <= 0) {
        canteenCart.splice(index, 1);
    }

    document.dispatchEvent(new CustomEvent("canteenCartUpdated"));
}

function removeFood(index) {
    canteenCart.splice(index, 1);

    document.dispatchEvent(new CustomEvent("canteenCartUpdated"));
}

function displayCart() {
    const cartList = document.getElementById("cartList");
    cartList.replaceChildren();

    let subtotal = 0;

    canteenCart.forEach(function (item, index) {
        const itemTotal = calculateTotal(item.price, item.quantity);
        subtotal += itemTotal;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("p");
        details.textContent =
            item.name + " | Price: ₹" + item.price +
            " | Quantity: " + item.quantity +
            " | Subtotal: ₹" + itemTotal;

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.onclick = function () {
            changeQuantity(index, -1);
        };

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = function () {
            changeQuantity(index, 1);
        };

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = function () {
            removeFood(index);
        };

        row.append(details, minus, plus, remove);
        cartList.appendChild(row);
    });

    if (canteenCart.length === 0) {
        cartList.textContent = "Your cart is empty.";
    }

    const discount = calculateDiscount(subtotal);
    const gst = calculateGST(subtotal - discount);
    const finalBill = subtotal - discount + gst;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("finalBill").textContent =
        finalBill.toFixed(2);
}

document.addEventListener("canteenCartUpdated", displayCart);

document.getElementById("foodSearch")
    .addEventListener("input", function (event) {
        displayFoodMenu(event.target.value);
    });

document.getElementById("placeOrderBtn")
    .addEventListener("click", function () {

        const orderOutput = document.getElementById("orderOutput");

        if (canteenCart.length === 0) {
            alert("Please add food to your cart first.");
            return;
        }

        const customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {
            orderOutput.textContent = "Order cancelled.";
            return;
        }

        const confirmed = confirm("Do you want to place this order?");

        if (!confirmed) {
            orderOutput.textContent = "Order cancelled.";
            return;
        }

        orderOutput.textContent =
            "Order placed successfully!\nCustomer: " +
            customerName.trim();

        canteenCart.length = 0;
        displayCart();

        alert("Order placed successfully!");
    });

displayFoodMenu();
displayCart();

// Typed.js welcome animation
const typedMessage = document.getElementById("typed-message");

if (typedMessage && typeof Typed !== "undefined") {
    typedMessage.textContent = "";

    new Typed("#typed-message", {
        strings: [
            "Welcome to CAMPUS CANTEEN!",
            "Order your favourite food!",
            "Fresh food, happy campus!"
        ],
        typeSpeed: 45,
        backSpeed: 25,
        backDelay: 1200,
        loop: true
    });
}

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 700,
        once: true,
        offset: 80
    });
}

// Particles.js background in the Home section
if (typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
        particles: {
            number: {
                value: 45,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: "#16a34a"
            },
            shape: {
                type: "circle"
            },
            opacity: {
                value: 0.45
            },
            size: {
                value: 4,
                random: true
            },
            line_linked: {
                enable: true,
                distance: 140,
                color: "#22c55e",
                opacity: 0.3,
                width: 1
            },
            move: {
                enable: true,
                speed: 2
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "repulse"
                },
                onclick: {
                    enable: true,
                    mode: "push"
                }
            },
            modes: {
                repulse: {
                    distance: 100
                },
                push: {
                    particles_nb: 3
                }
            }
        },
        retina_detect: true
    });
}