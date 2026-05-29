let age = "30";

if (age >= 0 && age <= 12) {
    console.log("Child");
} 
else if (age >= 13 && age <= 19) {
    console.log("Teen");
} 
else if (age >= 20 && age <= 35) {
    console.log("Adult");
} 
else if (age >= 36 && age <= 60) {
    console.log("Middle Age");
} 
else if (age > 60) {
    console.log("Senior Citizen");
} 
else {
    console.log("Invalid Age");
}