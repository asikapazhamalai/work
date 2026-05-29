let salary = 450000;
let calculation;
if (salary < 200000) {
    console.log("bonus=20%")
        calculation = salary * 20 / 100;
        console.log ("the bonus amount = " + calculation)
} 
else if (salary < 500000) {
    console.log("bonus=10%")
        calculation = salary * 10 / 100;
        console.log ("the bonus amount = " + calculation);
} 
else if (salary < 1000000) {
   console.log("bonus=5%")
        calculation = salary * 5 / 100;
        console.log ("the bonus amount = " + calculation);
} 
else {
    bonus = 0;
}