let m1 = parseInt(prompt("Enter mark 1:"));
let m2 = parseInt(prompt("Enter mark 2:"));
let m3 = parseInt(prompt("Enter mark 3:"));

if (m1 >= 35 && m2 >= 35 && m3 >= 35) {

    if (m1 >= 75 && m2 >= 75 && m3 >= 75) {
        console.log("Distinction");
    } else {
        console.log("Normal Pass");
    }

} else if (
    (m1 < 35 && m2 >= 35 && m3 >= 35) ||
    (m2 < 35 && m1 >= 35 && m3 >= 35) ||
    (m3 < 35 && m1 >= 35 && m2 >= 35)
) {

    console.log("Supplementary");

} else {
    console.log("Fail");
}