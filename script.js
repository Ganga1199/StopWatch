let hour = 0;
let min = 0;
let sec = 0;
let ms = 0; // centiseconds: 1 ms unit = 10 ms real time

let interval = null;
let running = false;

const hourEl = document.querySelector(".hour");
const minEl  = document.querySelector(".min");
const secEl  = document.querySelector(".sec");
const msEl   = document.querySelector(".ms");
const toggleBtn = document.querySelector(".toggle");
const resetBtn  = document.querySelector(".reset");

// Start/Stop toggle functionality
toggleBtn.addEventListener("click", function() {
  if (!running) {
    interval = setInterval(runTimer, 10); // every 10 ms
    running = true;
    toggleBtn.textContent = "Stop";
  } else {
    clearInterval(interval);
    running = false;
    toggleBtn.textContent = "Start";
  }
});

// Reset all fields
resetBtn.addEventListener("click", function() {
  clearInterval(interval);
  hour = min = sec = ms = 0;
  running = false;
  hourEl.textContent = "00";
  minEl.textContent = "00";
  secEl.textContent = "00";
  msEl.textContent = "00";
  toggleBtn.textContent = "Start";
});

function runTimer() {
  ms++;
  if (ms > 99) { // 1 second
    ms = 0;
    sec++;
    if (sec > 59) {
      sec = 0;
      min++;
      if (min > 59) {
        min = 0;
        hour++;
      }
    }
  }
  hourEl.textContent = hour.toString().padStart(2, "0");
  minEl.textContent  = min.toString().padStart(2, "0");
  secEl.textContent  = sec.toString().padStart(2, "0");
  msEl.textContent   = ms.toString().padStart(2, "0");
}
