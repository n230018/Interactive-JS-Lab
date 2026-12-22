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