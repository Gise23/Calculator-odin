let a;
let b;
let operator;
let justCalculated = false;
const screenDiv = document.querySelector("#screen");
const btns = document.querySelectorAll("button");

btns.forEach((button) => {
    button.addEventListener("click", (e) => {
        const btn = e.currentTarget.dataset.id;
        calculateInput(btn);
    });
});

document.addEventListener("keydown", (e) => {
    const key = e.key;
    let btn;
    if (key === "*") btn = "x";
    else if (key === "Enter" ) btn = "=";
    else if (key === "Backspace") btn = "backspace";
    else if ("0123456789.+-/".includes(key)) btn = key;
    else return;

    if (e.repeat) return;

    calculateInput(btn);
});

function calculateInput(btn){
    const isOperator = ["+", "-", "x", "/"].includes(btn);
    let result = "";

    if (btn === "clear"){
        clearScreen();
        return;
    }

    if (btn === ".") {
        if (!operator){
            if ((a || "").includes(".")) return;
            if (!a) a = "0";
        }  
        if (operator){
            if ((b || "").includes(".")) return;
            if (!b) b = "0";
        }
    }

    if (btn === "backspace"){
        if (b){
            b = b.slice(0, -1);
            screenDiv.textContent = fitScreen(`${a} ${operator} ${b}`);
        } else if (operator){
            operator = "";
            screenDiv.textContent = a;
        } else if (a){
            if (a.length === 1){
                a = "";
            } else {
                a = a.slice(0, -1);
            }
            screenDiv.textContent = a;
        }
        return;
    }

    if (btn === "=" && a && b && operator){
        result = operate(a, b, operator);

        if (result === undefined) return;

        screenDiv.textContent = (Number(result).toFixed(2));
        a = String(result);
        b = "";
        operator = "";
        justCalculated = true;
        return;
    }

    if (justCalculated && !isOperator && btn !== "="){
        a = btn;
        b = ""
        operator = ""
        justCalculated = false;
        screenDiv.textContent = a;
        return;
    }

    if (!isOperator && btn !== "="){
        if (!operator){
            a = (a || "") + btn;
            screenDiv.textContent = a;
        }  else { 
            b = (b || "") + btn;
            screenDiv.textContent = fitScreen(`${a} ${operator} ${b}`);
        } 
    }

    if (isOperator) {
        if (a && b && operator) {
            result = operate(a, b, operator);

            if (result === undefined) return;

            a = String(result);
            b = "";
        }
        operator = btn;
        justCalculated = false;
        screenDiv.textContent = `${a} ${operator}`;
    }
}

function fitScreen(text) {
    return String(text).slice(0, 17);
}

function clearScreen(){
    a = "";
    b = "";
    operator = "";
    justCalculated = false;
    screenDiv.textContent = "";
}

const operate = (a,b,operator) => {
    a = Number(a);
    b = Number(b);

    if (operator === "+"){
        return add(a,b);
    }
    if (operator === "-"){
        return subtract(a,b);
    }
    if (operator === "x"){
        return multiply(a,b);
    } 
    if (operator === "/"){
        if (b === 0) {
            alert("We can't divide by 0");
            clearScreen();
            return;
        }
        return divide(a,b);
    } 
}

const add = function(a,b) {
	return a + b;
};

const subtract = function(a,b) {
	return a - b;
};

const multiply = function(a,b) {
	return a * b;
};

const divide = function(a,b) {
	return a / b;
};

