//! Basic class

// class Department {
//     name: string;

//     constructor(n: string){
//         this.name = n;
//     }

//     describe(this: Department){
//         console.log("Department", this.name)
//     }
// }


// const accounting = new Department("Accounting");
// accounting.describe();

// const accountcopy = {
//     name: "Account Copy",
//     describe : accounting.describe
    
// }

// accountcopy.describe();



//! Access modifier, public = by default, and private
// class Department {
//     // public name: string; 

// //    private emploess: string[] = [];

//     constructor(public name: string, private emploess: string[]){
//         // this.name = n;
//         // this.emploess = []
//     }

//     describe(this: Department){
//         console.log("Department", this.name)
//     }

//     addEmployees(emp : string){
//         this.emploess.push(emp)
//     }

//     printEmployees(){
//         console.log('Number of employess', this.emploess.length);
//         console.log(this.emploess);

//     }
// }


// const accounting = new Department("Accounting", []);
// accounting.describe();
// accounting.addEmployees("Satyam");
// accounting.addEmployees("Kumar");
// accounting.addEmployees("Singh");

// accounting.printEmployees();

// // accounting.emploess = ["xyz"];
// accounting.printEmployees();



//! Readonly
class Department {
    public name: string; 

   private emploess: string[];
   private readonly id : string;

    constructor(n: string){
        this.name = n;
        this.emploess = []
        this.id = "d1";
    }

    describe(this: Department){
       // this.id = "20";   //! readonly can define only once
        console.log("Department", this.name)
    }

    addEmployees(emp : string){
        this.emploess.push(emp)
    }

    printEmployees(){
        console.log('Number of employess', this.emploess.length);
        console.log(this.emploess);

    }
}