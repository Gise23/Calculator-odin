let a;
let b;
let operator;
let justCalculated = false;
const screenDiv = document.querySelector("#screen");
const btns = document.querySelectorAll("button");

btns.forEach((button) => {
    button.addEventListener("click", (e) => {
        const btn = e.currentTarget.dataset.id;
        const isOperator = ["+", "-", "x", "/"].includes(btn);
        const result = operate(a, b, operator);

        if (btn === ".") {
            if (!operator){
                if ((a || "").includes(".")) return;
                if (!a) a = "0";
                screenDiv.textContent = a;
            }  
            if (operator){
                if ((b || "").includes(".")) return;
                if (!b) b = "0";
                screenDiv.textContent = b;
            }
        };

        if (btn == "backSpace"){
            if (b){
                b = b.slice(0, -1);
                screenDiv.textContent = fitScreen(`${a} ${operator} ${b}`);;
            } else if (operator){
                operator = ""
                screenDiv.textContent = a;
            } else if (a){
                a = a.slice(0, -1);
                screenDiv.textContent = a;
            }
            return;
        }

        if (!isOperator && btn !== "="){
            if (!operator){
                a = (a || "") + btn;
                screenDiv.textContent = a;
            } else if (a && operator == "/" && btn == "0"){
                alert("We can't divide by 0");
            } else { 
                b = (b || "") + btn;
                screenDiv.textContent = fitScreen(`${a} ${operator} ${b}`);
            } 
        }

        if (justCalculated && !isOperator && btn !== "="){
            a = btn;
            b = ""
            operator = ""
            screenDiv.textContent = a;
            justCalculated = false;
        } 
        
        if (isOperator) {
            if (a && b && operator) {
                a = result;
                b = "";
            }
            operator = btn;
            screenDiv.textContent = `${a} ${operator}`;
        }

        if (btn === "=" && a && b && operator){
            screenDiv.textContent = (Number(result).toFixed(2));
            a = result;
            justCalculated = true;
        }

        if (btn === "clear"){
            clearScreen(a,b,operator);
        }
    });
});

function fitScreen(text) {
    return String(text).slice(0, 17);
}

function clearScreen(a,b,operator){
    a = "";
    b = "";
    operator = "";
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

