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

const add = function(a, b) {
    result = a + b;
};

const subtract = function(a, b) {
    result = a - b;
};

const multiply = function(a, b) {
    result = a * b;
};

const divide = function(a, b) {
    result = a / b;
};

const operate = function (a, op, b) {
    if (op === "+") {
        add(a, b);
        screen.textContent = result;
    } else if (op === "-") {
        subtract(a, b);
        screen.textContent = result;
    } else if (op === "*") {
        multiply(a, b);
        screen.textContent = result;
    } else if (op === "/") {
        if (b === 0) {
            screen.textContent = "u cnt do dat!";
            step = 0;
            a = undefined;
            b = undefined;
            numArr = [];
            numArr2 = [];
        } else {
            divide(a, b);
            screen.textContent = result;
        }
    }
};

addB.addEventListener("click", () => {
    if (step === 1) {
        op = "+";
        step = 2;
    } else if (step === 2) {
        operate(a, op, b);
        a = result;
        op = "+";
        b = undefined;
        numArr2 = [];
    }
});

subtractB.addEventListener("click", () => {
    if (step === 1) {
        op = "-";
        step = 2;
    } else if (step === 2) {
        operate(a, op, b);
        a = result;
        op = "-";
        b = undefined;
        numArr2 = [];
    }
});

multiplyB.addEventListener("click", () => {
    if (step === 1) {
        op = "*";
        step = 2;
    } else if (step === 2) {
        operate(a, op, b);
        a = result;
        op = "*";
        b = undefined;
        numArr2 = [];
    }
});

divideB.addEventListener("click", () => {
    if (step === 1) {
        op = "/";
        step = 2;
    } else if (step === 2) {
        operate(a, op, b);
        a = result;
        op = "/";
        b = undefined;
        numArr2 = [];
    }
});

equalsB.addEventListener("click", () => {
    if (b != 0 || b != undefined || b != NaN) {
        operate(a, op, b);
        step = 0;
        a = undefined;
        b = undefined;
        numArr = [];
        numArr2 = [];
    }
});
