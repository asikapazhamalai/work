let correctPassword = "admin123";
let attempts = ["1234", "pass", "admin", "admin123", "root"];
let wrongCount = 0;
for (let attempt of attempts) {
  if (attempt === correctPassword) {
    console.log("Access Granted");
    console.log("Wrong attempts:", wrongCount);
    break;
  } else {
    wrongCount++;
  }
}