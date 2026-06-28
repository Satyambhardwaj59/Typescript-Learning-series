// function add(num1, num2) {
//     if(typeof num1 === "number" && typeof num2 === "number") {

//         return num1 + num2;
//     } else return +num1 + num2;
// }



// function add(num1: number, num2: number) {
//  return num1 + num2;
// }

// const num1 = 20;
// const num2 = 30;

// const ans = add(num1, num2);

// console.log(ans);


//!   Types in TypeScript

function add(num1: number, num2: number, isLog: boolean, someText: string) {
    if (isLog) {
        console.log(`${someText} ${num1 + num2}`);
    } else console.log("No need to add");
}

const num1 = 20;
const num2 = 30;
const isLog = true;
const someText = "The sum of 2 number is:"

add(num1, num2, isLog, someText);


