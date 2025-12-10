
//elements and css
const container = document.querySelector(".container");
let numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
let validOps = ["+", "-", "/", "*"]
let containerWidth = 400;
let containerHeight = 500;
let displayWidth = containerWidth;
let displayHeight = 100;

let rows = 4;
let columns = 4;
let numbersBtnsWidth = containerWidth / columns;
let numbersBtnsHeight = (containerHeight - displayHeight) / rows;

Object.assign(container.style,{
    height: containerHeight + "px",
    width: containerWidth + "px",
})


const display = document.createElement("div");
display.classList.add("display");
container.prepend(display);
display.textContent = "1227377"

Object.assign(display.style, {
    width: displayWidth + "px",
    height: displayHeight + "px",
})

for(let i = 0; i < numbers.length; i++){
    const numbersBtns = document.createElement("div");
    numbersBtns.classList.add("numbers-btns");
    container.append(numbersBtns);
    numbersBtns.textContent = i;

    Object.assign(numbersBtns.style,{
        width: numbersBtnsWidth + "px",
        height: numbersBtnsHeight + "px",
    }) 
}

for(let i = 0; i < validOps.length; i++){
    const operatorBtns = document.createElement("div");
    operatorBtns.classList.add("operator-btns");
    container.append(operatorBtns);
    operatorBtns.textContent = validOps[i];

    Object.assign(operatorBtns.style,{
        width: numbersBtnsWidth + "px",
        height: numbersBtnsHeight + "px",
    }) 
}

const clearBtn = document.createElement("div");
clearBtn.classList.add("clear-btn");
container.append(clearBtn);
clearBtn.textContent = "Clear";

Object.assign(clearBtn.style,{
        width: numbersBtnsWidth + "px",
        height: numbersBtnsHeight + "px",
})

//operator functions
const add = function(...args){
    for(let i = 0; i < args.length; i++){
        console.log(args[i]);
    }
    let sum = args.reduce((accumulator, currentValue) => accumulator + currentValue);
    console.log(`Sum: ${sum}`);
    return sum;
}

add(2, 3);

const subtract = function(...args){
    let difference = args.reduce((accumulator, currentValue) => accumulator - currentValue);
    console.log(`Difference: ${difference}`)
    return difference;
}

subtract(3, 2, 1, 1);

const multiply = function(...args){
    let product = args.reduce((accumulator, currentValue) => accumulator * currentValue);
    console.log(`Product: ${product}`);
    return product;
}

multiply(2, 3, 5);

const divide = function(...args){
    let quotient =  args.reduce((accumulator, currentValue) => accumulator / currentValue);
    console.log(`Quotient: ${quotient}`);
    return quotient;
}

divide(6, 3, 2);

let args;
let operator;

const operate = function(operator, ...args){
    if(!validOps.includes((operator))){
        return "INVALID INPUT";
    }
    if(operator === "+"){
        return "Sum: " + add(...args);
    }
    else if(operator === "-"){
        return "Difference: " + subtract(...args);;
    }
    else if(operator === "*"){
        return "Product: " + multiply(...args);
    }
    else if(operator === "/"){
        return "Quotient: " + divide(...args);
    }
}

operate("*", 3, 5);