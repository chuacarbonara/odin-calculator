let numArr = [];
let numArr2 = [];
let a = 0;
let b = 0;
let op;
let result = 0;
let step = 0;
const screen = document.getElementById("screen");
const numB = document.querySelectorAll(".numbtn");
const clearB = document.querySelector("#clear");
const addB = document.querySelector("#addB");
const subtractB = document.querySelector("#subtractB");
const multiplyB = document.querySelector("#multiplyB");
const divideB = document.querySelector("#divideB");
const equalsB = document.querySelector("#equals");


function getNum(button) {
    const value = button.textContent;
    if (step === 0 || step === 1) {
        numArr.push(value);
        a = Number(numArr.join(""));
        screen.textContent = a;
        step = 1;
    } else if (step === 2) {
        numArr2.push(value);
        b = Number(numArr2.join(""));
        screen.textContent = b;
    }
}

numB.forEach(button => button.addEventListener("click", () => getNum(button)));

clearB.addEventListener("click", () => {
    screen.textContent = "";
    numArr = [];
    numArr2 = [];
    a = undefined;
    b = undefined;
    step = 0;
});

addB.addEventListener("click", () => {
    op = "+";
    step = 2;
});

subtractB.addEventListener("click", () => {
    op = "-";
    step = 2;
});

multiplyB.addEventListener("click", () => {
    op = "*";
    step = 2;
});

divideB.addEventListener("click", () => {
    op = "/";
    step = 2;
});

equalsB.addEventListener("click", () => {
    if (op === "+") {
        result = a + b;
        screen.textContent = result;
    } else if (op === "-") {
        result = a - b;
        screen.textContent = result;
    } else if (op === "*") {
        result = a * b;
        screen.textContent = result;
    } else if (op === "/") {
        result = a / b;
        screen.textContent = result;
    }
});