//!  Unknown, Never and Any Types



//! any

// let value: any;

// value = 10;
// value = "Hello";
// value = true;
// value = [1, 2, 3];
// value = {};

// let value: any = "Satyam";

// console.log(value.toUpperCase());
// console.log(value.toFixed(2)); // No TypeScript error



//! unknown

let value: unknown = "Satyam";

// value = 10;
// value = "Hello";
// value = true;



// console.log(value.toUpperCase());   //! error : 'value' is of type 'unknown'

if (typeof value === "string") {
    console.log(value.toUpperCase());
}

//!  never return type
function generateError(message: string, code: number) : never {
    throw {message: message, statusCode: code}
    
}

const res = generateError('Internal server error', 500)
console.log(res);