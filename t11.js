let balance = 500;
let withdrawAmount = 50;

if (withdrawAmount % 100 !== 0) {
    console.log("Amount should be multiple of 100");
} 
else if (withdrawAmount > balance) {
    console.log("Insufficient balance");
} 
else if ((balance - withdrawAmount) < 500) {
    console.log("Minimum balance of 500 should be maintained");
} 
else {
    balance -= withdrawAmount;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance:", balance);
}