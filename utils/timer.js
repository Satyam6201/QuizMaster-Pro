let timerInterval;

function startTimer(duration, onEnd) {
  let time = duration;
  const timerElement = document.getElementById("timer");
  timerElement.textContent = time;

  timerInterval = setInterval(() => {
    time--;
    timerElement.textContent = time;

    // ADD PULSING EFFECT WHEN TIME <= 5
    if (time <= 5) {
      timerElement.classList.add("timer-warning");
    } else {
      timerElement.classList.remove("timer-warning");
    }

    if (time === 0) {
      clearInterval(timerInterval);
      onEnd();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  document.getElementById("timer").classList.remove("timer-warning");
}