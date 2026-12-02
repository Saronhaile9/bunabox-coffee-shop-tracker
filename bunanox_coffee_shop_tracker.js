
// BunaBox - Coffee Shop Order Tracker

// 1. Shop Information
const shop = {
    name: "BunaBox",
    location: "Addis Ababa, Ethiopia",
    owner: "Selam",
    contact: {
        phone: "0912345678",
        email: "bunabox@gmail.com"
    }
};

console.log("===== WELCOME TO " + shop.name + " =====");
console.log("Location: " + shop.location);
console.log("Owner: " + shop.owner);


// 2. Customer Orders
const orders = [
    {
        id: 1,
        customer: "Abel",
        item: "Coffee",
        quantity: 2,
        price: 80,
        status: "Paid",
        note: "Extra sugar"
    },
    {
        id: 2,
        customer: "Sara",
        item: "Tea",
        quantity: 1,
        price: 40,
        status: "Paid",
        note: "No sugar"
    },
    {
        id: 3,
        customer: "Dawit",
        item: "Sandwich",
        quantity: 2,
        price: 120,
        status: "Pending",
        note: "Take away"
    },
    {
        id: 4,
        customer: "Liya",
        item: "Macchiato",
        quantity: 1,
        price: 100,
        status: "Paid",
        note: "Hot"
    },
    {
        id: 5,
        customer: "Mahi",
        item: "Juice",
        quantity: 1,
        price: 90,
        status: "Paid",
        note: "Orange juice"
    },
    {
        id: 6,
        customer: "Nahom",
        item: "Cake",
        quantity: 2,
        price: 70,
        status: "Pending",
        note: "Chocolate cake"
    }
];


// 3. Functions

// Standard function
function calculateTotal(order) {
    let total = order.quantity * order.price;
    return total;
}

// Function expression
const formatMoney = function(amount) {
    return amount + " ETB";
};

// Arrow function
const countOrders = () => orders.length;

// Default parameter
function welcomeCustomer(name = "Customer") {
    return "Welcome, " + name + "!";
}

// Rest parameter
function displayInfo(...information) {
    console.log(information);
}


// 4. Calculate Each Order Total Using map()
const orderTotals = orders.map(function(order) {
    return calculateTotal(order);
});


// 5. Display Orders Using forEach() and a Callback
function displayOrders(callback) {
    orders.forEach(function(order) {
        callback(order);
    });
}

function showOrder(order) {
    console.log(
        "Order " + order.id + ": " +
        order.customer + " - " +
        order.item + " - " +
        formatMoney(calculateTotal(order)) +
        " - " + order.status
    );
}

console.log("\n===== CUSTOMER ORDERS =====");
displayOrders(showOrder);


// 6. Filter Orders Using filter()
const paidOrders = orders.filter(function(order) {
    return order.status === "Paid";
});

const pendingOrders = orders.filter(function(order) {
    return order.status === "Pending";
});


// 7. Calculate Revenue Using reduce()
const paidRevenue = paidOrders.reduce(function(total, order) {
    return total + calculateTotal(order);
}, 0);

const pendingAmount = pendingOrders.reduce(function(total, order) {
    return total + calculateTotal(order);
}, 0);

const totalValue = orders.reduce(function(total, order) {
    return total + calculateTotal(order);
}, 0);

const averageOrder = totalValue / countOrders();


// 8. Find the Most Expensive Order Using a Loop
let mostExpensive = orders[0];

for (let i = 1; i < orders.length; i++) {
    if (calculateTotal(orders[i]) > calculateTotal(mostExpensive)) {
        mostExpensive = orders[i];
    }
}


// 9. Find Unique Items
const uniqueItems = [];

for (let i = 0; i < orders.length; i++) {
    if (!uniqueItems.includes(orders[i].item)) {
        uniqueItems.push(orders[i].item);
    }
}


// 10. Search for a Customer Using find()
const searchName = "Liya";

const customerOrder = orders.find(function(order) {
    return order.customer.toLowerCase() === searchName.toLowerCase();
});


// 11. Filter Coffee Orders
const coffeeOrders = orders.filter(function(order) {
    return order.item === "Coffee";
});


// 12. Control Flow: if/else
if (paidRevenue > 0) {
    console.log("\nThe shop has received payments.");
} else {
    console.log("\nNo payments received yet.");
}


// Logical AND (&&)
if (paidOrders.length > 0 && pendingOrders.length > 0) {
    console.log("There are both paid and pending orders.");
}

// Logical OR (||)
if (shop.owner === "Selam" || shop.owner === "Abel") {
    console.log("The shop owner is recognized.");
}


// Ternary operator
const shopStatus = orders.length > 0 ? "Open for orders" : "No orders";

console.log("Shop Status: " + shopStatus);


// Truthy and Falsy
if (shop.contact.phone) {
    console.log("Contact number is available.");
} else {
    console.log("No contact number.");
}


// 13. Switch Statement
function getPaymentMessage(status) {
    switch (status) {
        case "Paid":
            return "Payment completed";
        case "Pending":
            return "Waiting for payment";
        default:
            return "Unknown payment status";
    }
}

console.log("\n===== PAYMENT INFORMATION =====");

for (let i = 0; i < orders.length; i++) {
    console.log(
        orders[i].customer + ": " +
        getPaymentMessage(orders[i].status)
    );
}


// 14. Type Conversion and Type Coercion
let quantityText = "2";
let convertedQuantity = Number(quantityText);

console.log("\nConverted quantity: " + convertedQuantity);

// Type coercion
let example = "10" + 5;
console.log("Type coercion example: " + example);


// 15. Destructuring
const { name, location, owner } = shop;

console.log("\nShop Name: " + name);
console.log("Location: " + location);
console.log("Owner: " + owner);


// 16. Spread Operator: Copy and Update an Order
const updatedOrder = {
    ...orders[0],
    status: "Paid"
};

console.log("\nUpdated Order Status: " + updatedOrder.status);


// 17. Optional Chaining
console.log("Order Note: " + (orders[1].note?.toUpperCase() || "No note"));


// 18. Rest Parameter Example
displayInfo("BunaBox", "Coffee Shop", "Addis Ababa");


// 19. Search Result
console.log("\n===== CUSTOMER SEARCH =====");

if (customerOrder) {
    console.log("Found: " + customerOrder.customer);
    console.log("Item: " + customerOrder.item);
} else {
    console.log("Customer not found.");
}


// 20. Coffee Order Result
console.log("\n===== COFFEE ORDERS =====");

coffeeOrders.forEach(function(order) {
    console.log(order.customer + " ordered " + order.item);
});


// 21. Final Daily Report
console.log("\n========== DAILY REPORT ==========");

console.log("Shop: " + shop.name);
console.log("Total Orders: " + countOrders());
console.log("Paid Orders: " + paidOrders.length);
console.log("Pending Orders: " + pendingOrders.length);
console.log("Paid Revenue: " + formatMoney(paidRevenue));
console.log("Pending Amount: " + formatMoney(pendingAmount));
console.log("Total Order Value: " + formatMoney(totalValue));
console.log("Average Order Value: " + formatMoney(averageOrder));

console.log(
    "Most Expensive Order: " +
    mostExpensive.customer + " - " +
    mostExpensive.item + " - " +
    formatMoney(calculateTotal(mostExpensive))
);

console.log("Unique Items: " + uniqueItems.join(", "));


// 22. JSON
const report = {
    shopName: shop.name,
    totalOrders: countOrders(),
    paidOrders: paidOrders.length,
    pendingOrders: pendingOrders.length,
    revenue: paidRevenue
};

const jsonReport = JSON.stringify(report);

console.log("\n===== JSON REPORT =====");
console.log(jsonReport);

// Convert JSON back into a JavaScript object
const parsedReport = JSON.parse(jsonReport);

console.log("Report for: " + parsedReport.shopName);
console.log("Revenue: " + formatMoney(parsedReport.revenue));

console.log("\n===== END OF REPORT =====");
