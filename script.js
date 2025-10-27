// Variables to store time
let minutes = 0;
let seconds = 0;
let milliseconds = 0;

// Timer control
let timer = null;
let running = false;

// Get display element
const display = document.getElementById("display");

// Function to update the time on screen
function updateDisplay() {
  let m = minutes.toString().padStart(2, "0");
  let s = seconds.toString().padStart(2, "0");
  let ms = milliseconds.toString().padStart(2, "0");
  display.textContent = `${m} : ${s} : ${ms}`;
}

// Start button
document.getElementById("startBtn").addEventListener("click", function () {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      milliseconds++;
      if (milliseconds === 100) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      updateDisplay();
    }, 10); // updates every 10 milliseconds
  }
});

// Stop button
document.getElementById("stopBtn").addEventListener("click", function () {
  running = false;
  clearInterval(timer);
});

// Reset button
document.getElementById("resetBtn").addEventListener("click", function () {
  running = false;
  clearInterval(timer);
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  updateDisplay();
});
