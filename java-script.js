let a;
let b;
let operator;
const screenDiv = document.querySelector("#screen");
const btns = document.querySelectorAll("button");

btns.forEach((button) => {
    button.addEventListener("click", (e) => {
        const btn = e.currentTarget.dataset.id;
        const isOperator = ["+", "-", "x", "/"].includes(btn);

        if (!isOperator && btn !== "="){
            if (!operator){
                a = (a || "") + btn;
                screenDiv.textContent = a;
            } else {
                b = (b || "") + btn;
                screenDiv.textContent = `${a} ${operator} ${b}`;
            } 
        } 
        if (isOperator) {
            if (a && b && operator) {
                const result = operate(a, b, operator);
                a = result;
                b = "";
            }
            operator = btn;
            screenDiv.textContent = `${a} ${operator}`;
        }

        if (btn === "=" && a && b && operator){
            const result = operate(a,b,operator);
            screenDiv.textContent = result;
            a = result;
        }
        console.log(btn); 
    });
});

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

// const sum = function(arr) {
// 	return arr.reduce((sum, arr) => {return sum + arr;}, 0)
// };

// const multiply = function(arr) {
//   return arr.reduce((total, value) => {return total * value;}, 1);
// };

// const power = function(a,b) {
// 	return a ** b;
// };

// const factorial = function(n) {
//   let result = 1;
//   let i = 1;
// 	while(i <= n){
//     result = result * i;
//     i++;
//   }
//   return result;
// };
