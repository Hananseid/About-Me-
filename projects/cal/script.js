const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener('click', () => {
    if (button.classList.contains('clear')) {
      currentInput = "";
      display.value = "";
    }
    else if (button.classList.contains('delete')) {

      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    }
    else if (button.classList.contains('equal')) {
      try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
      } catch {
        display.value = "error";
        currentInput = "";
      }
    }
    else {
      currentInput += button.getAttribute('data-value') || "";
      display.value = currentInput;
    }
  });
});