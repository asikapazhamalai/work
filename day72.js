let salary=30000;
let creditScore=730;
let experience=3;
 
    if (salary >= 30000) {
        if (creditScore > 750) {
            console.log("Loan Approved");
        }
         else {
            if (experience > 2) {
                console.log("Conditional Approval");
            } 
            else {
                console.log("Rejected");
            }
        }
    }
     else {
        console.log("Rejected");
    }