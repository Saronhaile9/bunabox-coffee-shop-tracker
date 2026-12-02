
// BunaBox Coffee Shop Order Tracker

// 1. Shop Information
const shop = {
    name: "BunaBox",
    location: "Addis Ababa",
    owner: "Selam",
    contact: {
        phone: "0912345678"
    }
};

const { name, location, owner } = shop;

const phone = shop.contact?.phone;

// 2. Customer Orders
const orders = [
    { id: "001", customer: "Abel", item: "Coffee", quantity: 2, price: 80, status: "Paid" },
    { id: "002", customer: "Sara", item: "Tea", quantity: 1, price: 40, status: "Paid" },
    { id: "003", customer: "Dawit", item: "Sandwich", quantity: 2, price: 120, status: "Pending" },
    { id: "004", customer: "Liya", item: "Macchiato", quantity: 1, price: 100, status: "Paid" },
    { id: "005", customer: "Mahi", item: "Juice", quantity: 1, price: 90, status: "Paid" },
    { id: "006", customer: "Nahom", item: "Cake", quantity: 2, price: 70, status: "Pending" }
];

// 3. Calculate Order Total
function calculateTotal(order) {
    let total = Number(order.quantity) * order.price;
    return total;
}

// Function expression
const formatMoney = function(amount) {
    return amount.toFixed(2);
};

// Arrow function with default parameter
const countOrders = (list = orders) => list.length;

// 4. Calculate Orders
let paidOrders = 0;
let pendingOrders = 0;
let revenue = 0;
let outstanding = 0;
let mostExpensive = orders[0];

for (let i = 0; i < orders.length; i++) {
    let total = calculateTotal(orders[i]);

    if (orders[i].status === "Paid" && total > 0) {
        paidOrders++;
        revenue += total;
    } else if (orders[i].status === "Pending") {
        pendingOrders++;
        outstanding += total;
    }

    if (total > calculateTotal(mostExpensive)) {
        mostExpensive = orders[i];
    }
}

// Reduce
let totalValue = orders.reduce(function(sum, order) {
    return sum + calculateTotal(order);
}, 0);

let average = countOrders() ? totalValue / countOrders() : 0;

// 5. Customer Search
let searchName = "Liya";

let foundOrder = orders.find(function(order) {
    return order.customer.toLowerCase() === searchName.toLowerCase();
});

// 6. Filter Coffee Orders
let coffeeOrders = orders.filter(order => order.item === "Coffee");

// 7. Unique Items
let uniqueItems = [...new Set(orders.map(order => order.item))];

// Rest parameter
function displayItems(...items) {
    return items.join(", ");
}

// 8. Object Copy and Property Update
const firstOrder = { ...orders[0] };
firstOrder.status = "Paid";

// Type coercion
let orderLabel = "#" + Number(orders[0].id).toString().padStart(3, "0");

// Ternary operator
let paymentStatus = foundOrder ? foundOrder.status : "Not found";

// Switch statement
function getStatus(status) {
    switch (status) {
        case "Paid":
            return "Paid";
        case "Pending":
            return "Pending";
        default:
            return "Unknown";
    }
}

// JSON stringify and parse
const shopJSON = JSON.stringify(shop);
const parsedShop = JSON.parse(shopJSON);

// Callback function
function displayOrders(callback) {
    orders.forEach(callback);
}

// 9. Display Report
console.log("============================================");
console.log("   BUNABOX COFFEE SHOP DAILY REPORT");
console.log("============================================");

console.log("Shop:", parsedShop.name);
console.log("Location:", parsedShop.location);
console.log("Owner:", parsedShop.owner);

console.log("\nCUSTOMER ORDERS");
console.log("--------------------------------------------");

console.log("Order   Customer   Item        Qty   Total   Status");
console.log("--------------------------------------------");

displayOrders(function(order) {
    let label = "#" + Number(order.id).toString().padStart(3, "0");

    console.log(
        label.padEnd(8) +
        order.customer.padEnd(11) +
        order.item.padEnd(12) +
        String(order.quantity).padEnd(6) +
        String(calculateTotal(order)).padEnd(8) +
        getStatus(order.status)
    );
});

console.log("--------------------------------------------");

// 10. Order Summary
console.log("\nORDER SUMMARY");
console.log("--------------------------------------------");

console.log("Total Orders:", countOrders());
console.log("Paid Orders:", paidOrders);
console.log("Pending Orders:", pendingOrders);

// 11. Financial Summary
console.log("\nFINANCIAL SUMMARY");
console.log("--------------------------------------------");

console.log("Revenue Collected:", revenue, "ETB");
console.log("Outstanding Amount:", outstanding, "ETB");
console.log("Total Order Value:", totalValue, "ETB");
console.log("Average Order Value:", formatMoney(average), "ETB");

// 12. Most Expensive Order
console.log("\nMOST EXPENSIVE ORDER");
console.log("--------------------------------------------");

console.log("Customer:", mostExpensive.customer);
console.log("Item:", mostExpensive.item);
console.log("Order Total:", calculateTotal(mostExpensive), "ETB");
console.log("Payment Status:", mostExpensive.status);

// 13. Unique Items
console.log("\nUNIQUE ITEMS ORDERED");
console.log("--------------------------------------------");

console.log(displayItems(...uniqueItems));

// 14. Customer Search
console.log("\nCUSTOMER SEARCH");
console.log("--------------------------------------------");

console.log("Searching for:", searchName);

if (foundOrder) {
    console.log("Customer:", foundOrder.customer);
    console.log("Item:", foundOrder.item);
    console.log("Quantity:", foundOrder.quantity);
    console.log("Payment Status:", paymentStatus);
} else {
    console.log("Customer not found.");
}

// 15. Coffee Orders
console.log("\nCOFFEE ORDERS");
console.log("--------------------------------------------");

coffeeOrders.forEach(function(order) {
    console.log(order.customer, "-", order.item);
});

// 16. Final Summary
console.log("\n============================================");
console.log("           END OF REPORT");
console.log("============================================");
