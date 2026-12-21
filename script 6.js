let storeName = "City Mart";
let minPurchaseForDiscount = 2000;
let isStoreOpen = true;
let couponCode = null;
let loyaltyPoints;
let storeInfo = { city: "Delhi", taxIncluded: true };
let discountRules = ["20% Premium", "10% Regular"];

console.log("Store Name (String):", storeName);
console.log("Minimum Purchase (Number):", minPurchaseForDiscount);
console.log("Store Open (Boolean):", isStoreOpen);
console.log("Coupon Code (Null):", couponCode);
console.log("Loyalty Points (Undefined):", loyaltyPoints);
console.log("Store Info (Object):", storeInfo);
console.log("Discount Rules (Array):", discountRules);

function runBilling() {

  let customerName = prompt("Enter customer's name:");
  if (customerName === null || customerName.trim() === "") {
    customerName = "Guest";
  }

  let purchaseAmount = Number(prompt("Enter total purchase amount (in Rs.):"));
  if (isNaN(purchaseAmount) || purchaseAmount < 0) {
    alert("Invalid purchase amount entered!");
    return;
  }

  let isPremiumMember = confirm("Are you a Premium Member? Click OK for Yes, Cancel for No.");
  let membershipStatus = isPremiumMember ? "Premium Member" : "Regular Member";

  let isEligibleForDiscount = purchaseAmount >= 2000;
  let getsPremiumDiscount = isPremiumMember && purchaseAmount >= 2000;

  console.log("Eligible for discount (>= 2000):", isEligibleForDiscount);
  console.log("Gets premium discount (premium && >= 2000):", getsPremiumDiscount);

  let discountRate = (purchaseAmount >= 2000) ? (isPremiumMember ? 0.20 : 0.10) : 0;

  let discountAmount = purchaseAmount * discountRate;
  let finalPayableAmount = purchaseAmount;
  finalPayableAmount -= discountAmount;

  let summary =
    "--- Billing Summary ---\n" +
    "Customer Name: " + customerName + "\n" +
    "Purchase Amount: Rs. " + purchaseAmount.toFixed(2) + "\n" +
    "Membership Status: " + membershipStatus + "\n" +
    "Discount Received: Rs. " + discountAmount.toFixed(2) + "\n" +
    "Final Payable Amount: Rs. " + finalPayableAmount.toFixed(2);

  alert(summary);

  document.getElementById("output").innerHTML =
    "<h3>Billing Summary</h3>" +
    "<p><strong>Customer Name:</strong> " + customerName + "</p>" +
    "<p><strong>Purchase Amount:</strong> Rs. " + purchaseAmount.toFixed(2) + "</p>" +
    "<p><strong>Membership Status:</strong> " + membershipStatus + "</p>" +
    "<p><strong>Discount Received:</strong> Rs. " + discountAmount.toFixed(2) + "</p>" +
    "<p><strong>Final Payable Amount:</strong> Rs. " + finalPayableAmount.toFixed(2) + "</p>";
}

runBilling();
