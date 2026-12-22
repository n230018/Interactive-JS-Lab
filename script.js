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