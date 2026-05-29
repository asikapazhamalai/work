let age = 100;
let salary = 30000;
let creditScore = 2050;

if (age < 21) {
    console.log("Not eligible age");
} 
else if (salary < 25000) {
    console.log("Salary too low");
} 
else if (creditScore < 700) {
    console.log("Poor credit score");
} 
else {
    console.log("Eligible");
}