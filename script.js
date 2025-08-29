// ==========================
// Part 1: Variables & Conditionals
// ==========================
let carStock = 5;
let customerInterested = true;

if (carStock > 0 && customerInterested) {
    console.log("Cars available for purchase!");
} else {
    console.log("Sorry, no cars available.");
}

// ==========================
// Part 2: Custom Functions
// ==========================
function greetCustomer(name) {
    console.log("Welcome to City Motors, " + name + "!");
}

function calculatePrice(basePrice, discountPercent) {
    let finalPrice = basePrice;
    if (discountPercent > 0) {
        finalPrice = basePrice - (basePrice * discountPercent / 100);
    }
    return finalPrice;
}

// Example calls
greetCustomer("Alice");
console.log("Discounted Price: $" + calculatePrice(30000, 10));

// ==========================
// Part 3: Loops
// ==========================
// For loop
for (let i = 1; i <= 3; i++) {
    console.log("Car Test Drive #" + i);
}

// While loop
let count = 0;
while (count < 3) {
    console.log("Maintenance check #" + (count + 1));
    count++;
}

// ==========================
// Part 4: DOM Interactions
// ==========================

// 1. Change intro text when button clicked
document.getElementById("change-text-btn").addEventListener("click", function() {
    document.getElementById("intro-text").textContent = "We offer financing options and trade-ins too!";
});

// 2. Add a new car to the list
document.getElementById("add-car-btn").addEventListener("click", function() {
    let newCar = document.createElement("li");
    newCar.textContent = "Electric Car";
    document.getElementById("car-list").appendChild(newCar);
});

// 3. Change site title color on hover
document.getElementById("site-title").addEventListener("mouseover", function() {
    this.style.color = "red";
});

document.getElementById("site-title").addEventListener("mouseout", function() {
    this.style.color = "white";
});