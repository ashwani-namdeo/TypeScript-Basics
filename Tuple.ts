// var employee= [101, "John", 50000];

// var emp:[number, string, number] = [102, "Cena", 60000];

// console.log (employee);          //[101, "John", 50000]
// console.log (emp);               // [102, "Cena", 60000]

// // How to access the elements of a tuple.

// console.log(employee[0]);       // 101
// console.log(employee[1]);       // "John"
// console.log(employee[2]);       // 50000    
// console.log(employee[3]);       // undefined

// How to add an element to a tuple.

// var employee: [number, string, number] = [101, "John", 50000];
// console.log(employee);                   // [ 101, 'John', 50000 ]
// employee.push(102, "Jane", 55000);
// console.log(employee);                  // [ 101, 'John', 50000, 102, 'Jane', 55000 ]

// // How to Remove an element from a tuple.

// employee.pop();
// console.log(employee);                  // [ 101, 'John', 50000, 102, 'Jane' ]

// // How to update an element in a tuple.

// var student: [number, string] = [101, "Smith"];
// console.log(student);                           // [ 101, 'Smith' ]
// student[1]= "Scott";
// console.log(student);                           // [ 101, 'Scott' ]    

// How to store multiple Arrays in a Tuple.

var student : [number, string, number, string] = [101, "Smith", 102, "Scott"];
console.log(student);                           // [ 101, 'Smith', 102, 'Scott' ]

var student1 : [number, string] [] = [[101, "Smith"], [102, "John"], [103, "Scott"]];
console.log(student1);

console.log(student1[0]);                     // [ 101, 'Smith' ]
console.log(student1[1]);                     // [ 102, 'John' ]
console.log(student1[2]);                     // [ 103, 'Scott' ]
