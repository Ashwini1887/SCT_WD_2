let startTime = null;
let timerInterval = null;
let elapsed = 0;
let isRunning = false;

const display = document.getElementById('display');
const lapList = document.getElementById('lapList');

function formatTime(ms) {
  const milliseconds = ("00" + (ms % 1000)).slice(-3);
  const seconds = Math.floor(ms / 1000) % 60;
  const minutes = Math.floor(ms / (1000 * 60)) % 60;
  const hours = Math.floor(ms / (1000 * 60 * 60));

  return (
    ("0" + hours).slice(-2) + ":" +
    ("0" + minutes).slice(-2) + ":" +
    ("0" + seconds).slice(-2) + "." +
    milliseconds
  );
}

function updateDisplay() {
  const now = Date.now();
  elapsed = now - startTime;
  display.textContent = formatTime(elapsed);
}

function start() {
  if (!isRunning) {
    startTime = Date.now() - elapsed;
    timerInterval = setInterval(updateDisplay, 10);
    isRunning = true;
  }
}

function pause() {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
  }
}

function reset() {
  clearInterval(timerInterval);
  elapsed = 0;
  isRunning = false;
  display.textContent = "00:00:00.000";
  lapList.innerHTML = "";
}

function lap() {
  if (!isRunning) return;
  const li = document.createElement("li");
  li.textContent = formatTime(elapsed);
  lapList.prepend(li);
}
