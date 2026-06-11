function Greet (greeting: string, name: string): string
{
    return (greeting + " " + name);
}

console.log (Greet("Welcome", "Scott"));
// console.log(Greet("Welcome"));                      // Compile Error- Expected 2 Auguments but got 1.
// console.log(Greet( "John", "Smith", "Jane"));       // Compile Error- Expected 2 Aurguments but got 3.


// Optional Parameters (Add a "?" after the variable name).

function Greet1 (greeting: string, name?: string): string
{
    return (greeting + " " + name);
}

console.log (Greet1 ("Welcome", "Ashwani"));
console.log (Greet1 ("Welcome"));                      // Welcome undefined
// console.log (Greet1 ("John", "Smith", "Scott"));    // Compile Error- Expected 1-2 arguments, but got 3.

// Default Parameters ()

function Greet3 (name:string, greeting:string= "Hello"):string
{
    return (name + " " + greeting);
}

console.log (Greet3 ("John"));                         // John Hello (Default parameter kicked in)
console.log (Greet3 ("Ashu", "Hi"));                   // Ashu Hi (Default parameter was overridden)
// console.log (Greet3 ("Jane", "Smith", "Scott"));    // Compile Error- Expected 1-2 arguments, but got 3.



