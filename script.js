let count = 0;
const numberDisplay = document.getElementById("number");

function increase() {
  count++;
  numberDisplay.textContent = count;
}

function decrease() {
  count--;
  numberDisplay.textContent = count;
}
