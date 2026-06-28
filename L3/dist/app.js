"use strict";
//! Union, Literal types and type Alise or custom type
function combine(num1, num2, combineType) {
    let result;
    if (typeof num1 === "number" && typeof num2 === "number" || combineType === "is-number") {
        result = +num1 + +num2;
    }
    else {
        result = num1.toString() + num2.toString();
    }
    return result;
}
const sum = combine("20", 30, "is-number");
const fullName = combine('Satyam', ' Kumar', "is-string");
console.log(sum, fullName);
const person = {
    firstName: "Satyam",
    age: 24,
    lastName: "Kumar",
    address: {
        line1: "Shamho dih",
        line2: "Shamho"
    }
};
console.log(person.firstName);
console.log(person.lastName);
console.log(person.address.line1);
