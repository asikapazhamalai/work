let age = 25;
let isWeekend = true;

let ticketPrice = 0;

if (age < 12) {
    ticketPrice = 100;
} 
else if (age >= 12 && age <= 59) {
    ticketPrice = 200;
} 
else {
    ticketPrice = 120;
}

if (isWeekend) {
    ticketPrice += 50;
}

console.log("Final Ticket Price: ₹" + ticketPrice);