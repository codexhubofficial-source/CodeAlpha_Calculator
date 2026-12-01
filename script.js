
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.value = currentInput;
}

function clearCalculator() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteNumber() {
    if (shouldResetDisplay) {
        currentInput = "0";
        shouldResetDisplay = false;
    } else {
        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";
    }
    updateDisplay();
}

function appendNumber(value) {
    if (shouldResetDisplay) {
        currentInput = value === "." ? "0." : value;
        shouldResetDisplay = false;
    } else if (value === "." && currentInput.includes(".")) {
        return;
    } else if (currentInput === "0" && value !== ".") {
        currentInput = value;
    } else {
        currentInput += value;
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    shouldResetDisplay = true;
}

function calculate() {
    if (operator === null || previousInput === "") return;

    const firstNumber = parseFloat(previousInput);
    const secondNumber = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "*":
            result = firstNumber * secondNumber;
            break;
        case "/":
            if (secondNumber === 0) {
                currentInput = "Cannot divide by zero";
                previousInput = "";
                operator = null;
                shouldResetDisplay = true;
                updateDisplay();
                return;
            }
            result = firstNumber / secondNumber;
            break;
        case "%":
            result = firstNumber % secondNumber;
            break;
    }

    currentInput = String(Number(result.toPrecision(12)));
    previousInput = "";
    operator = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function toggleSign() {
    if (currentInput === "0" || currentInput === "Cannot divide by zero") return;

    currentInput = currentInput.startsWith("-")
        ? currentInput.slice(1)
        : "-" + currentInput;

    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            clearCalculator();
        } else if (action === "delete") {
            deleteNumber();
        } else if (action === "calculate") {
            calculate();
        } else if (action === "sign") {
            toggleSign();
        } else if (value !== undefined) {
            if (["+", "-", "*", "/", "%"].includes(value)) {
                chooseOperator(value);
            } else {
                appendNumber(value);
            }
        }
    });
});

updateDisplay();
