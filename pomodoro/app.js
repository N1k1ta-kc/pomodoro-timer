const startBtn = document.getElementById("button");
const session = document.getElementById("time");

let myInterval;
let state = true;

startBtn.addEventListener("click", function appTimer() {
    const sessionAmount = Number.parseInt(session.textContent);
    if (sessionAmount == 25) {
        state = false;
        let totalSeconds = sessionAmount * 60;

        function updateSeconds() {
            const minuteDiv = document.querySelector(".minutes");
            const secondDiv = document.querySelector(".seconds");

            totalSeconds--;

            let minutesLeft = Math.floor(totalSeconds / 60);
            let secondsLeft = totalSeconds % 60;

            minuteDiv.textContent = minutesLeft;

            if (secondsLeft < 10) {
                secondDiv.textContent = "0" + secondsLeft;
            } else {
                secondDiv.textContent = secondsLeft;
            }
            if (minutesLeft == 0 && secondsLeft == 0) {
                clearInterval(myInterval);
                state = true;
            }
        };
    myInterval = setInterval(updateSeconds, 1000);
    } else {
        alert("Session ongoing.");
    }
}); 