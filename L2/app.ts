//! Object, Array, Tuple, enum



//! Object in ts
const person : {
    firstName: string;
    age: number;
    lastName: string;
    address: {
        line1: string;
        line2: string;
    }
} = {
    firstName: "Satyam",
    age: 24,
    lastName: "Kumar",
    address: {
        line1: "Shamho dih",
        line2: "Shamho"
    }
}

// console.log(person.firstName);
 
// console.log(person.lastName)
// console.log(person.address.line1)


//!   Array in ts

// const person : {
//     firstName: string;
//     age: number;
//     lastName: string;
//    //! skills: string[];   // number[]  // boolean[]

//    skills: any[]
// } = {
//     firstName: "Satyam",
//     age: 24,
//     lastName: "Kumar",
//     // skills: ["JavaScript", "React", "Node"]
//     skills: ["JavaScript", "React", "Node", 5, 6 , false]
// }


// console.log(`${person.firstName} has skills in ${person.skills[0] + ' ' + person.skills[1] + ' ' +  person.skills[2]}`);


// console.log(`${person.firstName} has skills in ${person.skills.join(", ")}`);



//! Tuple 

const product: [number, string] = [20, "Mobile"];

// console.log(product.join(", "))  



//! enum 

enum userRole {
    Admin,
    User, 
    Guest
}

function login(role: userRole){
    if (role === userRole.Admin) {
        console.log("Full Access");
    } else if (role === userRole.User) {
        console.log("Read Access");
    } else if (role === userRole.Guest) {
        console.log("Login first to read");
    }
}

login(userRole.Guest);