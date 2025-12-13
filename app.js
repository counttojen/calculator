//elements and styles
const display = document.querySelector(".display");
const buttonContainer = document.querySelector(".button-container");
const buttonValues = ["7", "8", "9", "+", "4", "5", "6", "-", "3", "2", "1", "x", "clear", "0", "=", "/",];
const numbers = /[0-9]/;
const displayOperators = ["+", "-", "x", "/"];

let operands = [];
let operators = [];
let currentNumber = "";


buttonValues.forEach(value =>{
    const square = document.createElement("div");
    square.classList.add("square");
    buttonContainer.append(square);
    square.textContent = value;

    switch(value){
        case ".":
        case "+":
        case "-":
        case "x":
        case "/":
        case "=":
        case "clear":
            square.classList.add("symbols");
    }

    square.addEventListener("click", ()=>{
        if(value === "clear"){
            display.textContent = "";
            currentNumber = "";
            operators = [];
            operands = [];
            return;
        }
        let displayText = display.textContent;
        let lastChar = displayText[displayText.length - 1];
        if((displayOperators.includes(lastChar) && displayOperators.includes(value))||(lastChar === "=")){
            return;
        }
        display.textContent += value;
        displayText = display.textContent;
        console.log(displayText);

        if(numbers.test(value)){
            currentNumber += value;
        }
        else if(displayOperators.includes(value) || value === "="){
            operands.push(currentNumber);
            currentNumber = "";
            operators.push(value);
        }

        console.log(`currentNumber: ${currentNumber}`);
        console.log(`operators: ${operators}`);
        console.log(`operands: ${operands}`);
        
})
})





//operator functions
const add = function(...args){
    return args.reduce((accumulator, currentValue) => accumulator + currentValue);
}

const subtract = function(...args){
    return args.reduce((accumulator, currentValue) => accumulator - currentValue);
}

const multiply = function(...args){
    return args.reduce((accumulator, currentValue) => accumulator * currentValue);
}

const divide = function(...args){
    return args.reduce((accumulator, currentValue) => accumulator / currentValue);
}

const validOperators = ["+", "-", "*", "/"];
const operate = function(a, operator, b){
    if(!validOperators.includes(operator)){
            return "ERROR: INVALID OPERATOR";
        };
    switch(operator){
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            return divide(a, b);
    }
}
console.log(operate(4, "+", 9));