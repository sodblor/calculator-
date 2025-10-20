const screen = document.querySelector(".screen");
const keys = document.querySelectorAll(".key");
let current = "0";
let previous = "";
let operator = "";

keys.forEach((key) =>
  key.addEventListener("click", () => {
    const value = key.textContent;

    if (value === "AC") {
      current = "0";
      previous = "";
      operator = "";
    } else if (value === "+/-") {
      current = (-parseFloat(current)).toString();
    } else if (value === "%") {
      current = (parseFloat(current) / 100).toString();
    } else if (["+", "−", "×", "÷"].includes(value)) {
      previous = current;
      current = "0";
      operator = value;
    } else if (value === "=") {
      if (previous && operator) {
        const a = parseFloat(previous);
        const b = parseFloat(current);
        current =
          operator === "+"
            ? (a + b).toString()
            : operator === "−"
            ? (a - b).toString()
            : operator === "×"
            ? (a * b).toString()
            : operator === "÷"
            ? b !== 0
              ? (a / b).toString()
              : "Error"
            : current;
        operator = "";
        previous = "";
      }
    } else if (value === ".") {
      if (!current.includes(".")) current += ".";
    } else {
      current = current === "0" ? value : current + value;
    }

    screen.textContent = current;
  })
);
