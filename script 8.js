let menuItems = [
  { id: 1, name: "Veg Burger", price: 120, available: true },
  { id: 2, name: "Margherita Pizza", price: 280, available: true },
  { id: 3, name: "French Fries", price: 90, available: true },
  { id: 4, name: "Pasta Alfredo", price: 240, available: false },
  { id: 5, name: "Cold Coffee", price: 150, available: true }
];

let restaurantName = "Spice Kitchen";
let deliveryCharge = 0;
let isKitchenOpen = true;
let specialNote = null;
let couponBonus;
let restaurantInfo = { city: "Pune", rating: 4.5 };
let paymentModes = ["Cash", "UPI", "Card"];

console.log("String:", restaurantName);
console.log("Number:", deliveryCharge);
console.log("Boolean:", isKitchenOpen);
console.log("Null:", specialNote);
console.log("Undefined:", couponBonus);
console.log("Object:", restaurantInfo);
console.log("Array:", paymentModes);

let availableFoodNames = menuItems
  .filter(function (item) {
    return item.available === true;
  })
  .map(function (item) {
    return item.name;
  });
console.log("Available Food Names (map):", availableFoodNames);

let budgetItems = menuItems.filter(function (item) {
  return item.price < 200;
});
console.log("Food Items below Rs. 200 (filter):", budgetItems);

console.log("Available Menu Items (forEach):");
menuItems.forEach(function (item) {
  if (item.available) {
    console.log(item.name + " - Rs. " + item.price);
  }
});

let totalMenuValue = menuItems.reduce(function (total, item) {
  return total + item.price;
}, 0);
console.log("Total Menu Value (reduce): Rs.", totalMenuValue);

function placeOrder() {

  let customerName = prompt("Enter your name:");
  if (customerName === null || customerName.trim() === "") {
    customerName = "Customer";
  }

  let selectedId = Number(
    prompt(
      "Enter Food Item ID to order:\n" +
      "1. Veg Burger (Rs. 120)\n" +
      "2. Margherita Pizza (Rs. 280)\n" +
      "3. French Fries (Rs. 90)\n" +
      "4. Pasta Alfredo (Rs. 240 - Unavailable)\n" +
      "5. Cold Coffee (Rs. 150)"
    )
  );

  let selectedItem = menuItems.find(function (item) {
    return item.id === selectedId;
  });
  console.log("Searched Food Item (find):", selectedItem);

  if (!selectedItem || !selectedItem.available) {
    alert("Selected food item is not found or currently unavailable.");
    return;
  }

  let quantity = Number(prompt("Enter quantity for " + selectedItem.name + ":"));
  if (isNaN(quantity) || quantity <= 0) {
    alert("Please enter a valid quantity!");
    return;
  }

  let isRegisteredMember = confirm("Are you a registered member of the restaurant?");

  let totalAmount = selectedItem.price * quantity;
  let finalPayableAmount = totalAmount;

  let eligibleForDiscount = totalAmount >= 500;
  let memberDiscountEligible = isRegisteredMember && totalAmount >= 500;
  console.log("Order >= 500:", eligibleForDiscount);
  console.log("Registered & Order >= 500:", memberDiscountEligible);

  let discountRate = (totalAmount >= 500) ? (isRegisteredMember ? 0.15 : 0.05) : 0;
  let discountAmount = totalAmount * discountRate;
  finalPayableAmount -= discountAmount;

  let billText =
    "--- Food Order Summary ---\n" +
    "Customer Name: " + customerName + "\n" +
    "Selected Item: " + selectedItem.name + "\n" +
    "Quantity: " + quantity + "\n" +
    "Total Amount: Rs. " + totalAmount.toFixed(2) + "\n" +
    "Discount Received: Rs. " + discountAmount.toFixed(2) + "\n" +
    "Final Payable Amount: Rs. " + finalPayableAmount.toFixed(2);

  alert(billText);

  document.getElementById("order-summary").innerHTML =
    "<h3>Order Summary</h3>" +
    "<p><strong>Customer Name:</strong> " + customerName + "</p>" +
    "<p><strong>Selected Food Item:</strong> " + selectedItem.name + "</p>" +
    "<p><strong>Quantity:</strong> " + quantity + "</p>" +
    "<p><strong>Total Amount:</strong> Rs. " + totalAmount.toFixed(2) + "</p>" +
    "<p><strong>Discount Received:</strong> Rs. " + discountAmount.toFixed(2) + "</p>" +
    "<p><strong>Final Payable Amount:</strong> Rs. " + finalPayableAmount.toFixed(2) + "</p>";
}

placeOrder();
