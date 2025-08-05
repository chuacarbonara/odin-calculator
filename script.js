let a = [];
let aJ;
let b = [];
let op;
const screen = document.getElementById("screen");
const buttons = document.querySelectorAll("button");

const add = function(a, b) {
    return a + b;
};

const subtract = function(a, b) {
    return a - b;
};

const multiply = function(a, b) {
    return a * b;
};

const divide = function(a, b) {
    return a / b;
};

const operate = function(a, b) {
    if (op == "+") {
        add(a, b);
    } else if (op == "-") {
        subtract(a, b);
    } else if (op == "*") {
        multiply(a, b);
    } else if (op == "/") {
        divide(a, b);
    }
};

function calculate(button) {
    const value = button.textContent;
    if (value === "C") {
        a = [];
        screen.textContent = "";
    } else {
    a.push(value);
    aJ = a.join("");
    screen.textContent = aJ;
    }
}

buttons.forEach(button => button.addEventListener("click", () => calculate(button)));