//! Function return type

function add(num1: number, num2: number) : number {
    return num1 + num2;
}

console.log(add(10, 20));

function greet(name: string) : void {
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

let combinedFunction : (a: number, b: number) => number;

combinedFunction = add;
console.log(combinedFunction(200, 300));

//! Function type & Callback

// function addHandler(num1 : number, num2: number, cb: (n: number) => void){

//     const result = num1 + num2;
//     cb(result)
// }


type CB = (n: number) => void

function addHandler(num1 : number, num2: number, cb:CB ){

    const result = num1 + num2;
    cb(result)
}

addHandler(10, 20, (result: number) => {
    console.log(result);
})