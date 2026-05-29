let purchase = 4500;
let discount = 0;

if (purchase > 3000) {
    discount = purchase * 0.20;
} 
else if (purchase > 1000) {
    discount = purchase * 0.10;
}

let finalAmount = purchase - discount;

console.log("Discount =", discount);
console.log("Final Amount =", finalAmount);