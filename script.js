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

alert("Order placed successfully!");
let result = confirm("Do you want to place the order?");
let customerName = prompt("Enter your name:");