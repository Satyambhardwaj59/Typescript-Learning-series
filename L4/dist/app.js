"use strict";
//! Function return type
function add(num1, num2) {
    return num1 + num2;
}
console.log(add(10, 20));
function greet(name) {
    console.log(`Hi, ${name}!`);
}
greet("Satyam");
// let combinedFunction : Function;
// combinedFunction = 10;     // invalid
// combinedFunction = function(){};  // valid
// combinedFunction = add;
// combinedFunction = greet;
// console.log(combinedFunction(1, 2));
// Good practice 
let combinedFunction;
combinedFunction = add;
console.log(combinedFunction(200, 300));
function addHandler(num1, num2, cb) {
    const result = num1 + num2;
    cb(result);
}
addHandler(10, 20, (result) => {
    console.log(result);
});
