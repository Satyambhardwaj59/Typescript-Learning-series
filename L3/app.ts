//! Union, Literal types and type Alise or custom type


//! Union

// function combine(num1: number | string, num2: number | string){
//     let result;
//     if (typeof num1 === "number" && typeof num2 === "number") {
//          result = num1 + num2;
//     } else {
//         result = num1.toString() + num2.toString();
//     }

//     return result;
// }


// const sum = combine(20, 30);
// const fullName = combine('Satyam', ' Kumar')

// console.log(sum, fullName);


//! Literal type 

// function combine(num1: number | string, num2: number | string, combineType: "is-number" | "is-string"){
//     let result;
//     if (typeof num1 === "number" && typeof num2 === "number" || combineType === "is-number") {
//          result = +num1 + +num2;
//     } else {
//         result = num1.toString() + num2.toString();
//     }

//     return result;
// }


// const sum = combine("20", 30, "is-number");
// const fullName = combine('Satyam', ' Kumar', "is-string")

// console.log(sum, fullName);



//! type Alice or custome type

type bothType = number | string;


function combine(num1: bothType, num2: bothType, combineType: "is-number" | "is-string"){
    let result;
    if (typeof num1 === "number" && typeof num2 === "number" || combineType === "is-number") {
         result = +num1 + +num2;
    } else {
        result = num1.toString() + num2.toString();
    }

    return result;
}


const sum = combine("20", 30, "is-number");
const fullName = combine('Satyam', ' Kumar', "is-string")

console.log(sum, fullName);


type User = {
    firstName: string;
    age: number;
    lastName: string;
    address: {
        line1: string;
        line2: string;
    }
}


const person : User = {
    firstName: "Satyam",
    age: 24,
    lastName: "Kumar",
    address: {
        line1: "Shamho dih",
        line2: "Shamho"
    }
}

console.log(person.firstName);
 
console.log(person.lastName)
console.log(person.address.line1)