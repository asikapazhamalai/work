function checkResult(name, mark1, mark2, mark3) {
    let total = mark1 + mark2 + mark3;
    let avg = parseInt(total / 3);
    console.log("avg:"+avg);
    if (avg >= 40) {
        console.log(name + ": Pass");
    } else {
        console.log(name + ": Fail");
    }
}

checkResult("asi", 50, 35, 40);