const display = document.getElementById("count");
let count = 0;

function updateDisplay() {
  display.textContent = count;
  display.classList.toggle("positive", count > 0);
  display.classList.toggle("negative", count < 0);
}

document.getElementById("increment").addEventListener("click", () => {
  count++;
  updateDisplay();
});

document.getElementById("decrement").addEventListener("click", () => {
  count--;
  updateDisplay();
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  updateDisplay();
});