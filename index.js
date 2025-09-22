// Get the display
const display = document.querySelector(".box1");

// Select all buttons
const buttons = document.querySelectorAll(".btn");

// Variable to hold current input
let currentInput = "";

// Add event listener to each button
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.getAttribute("data-value");

        if (value === "AC") {
            currentInput = "";
            display.textContent = "";
        } else if (value === "=") {
            try {
                currentInput = eval(currentInput.replace("X", "*"));
                display.textContent = currentInput;
            } catch {
                display.textContent = "Error";
                currentInput = "";
            }
        } else if (value === "+/-") {
            if (currentInput) {
                if (currentInput.startsWith("-")) {
                    currentInput = currentInput.slice(1);
                } else {
                    currentInput = "-" + currentInput;
                }
                display.textContent = currentInput;
            }
        } else {
            currentInput += value;
            display.textContent = currentInput;
        }
    });
});