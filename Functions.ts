// Named Functions.

function display()
{
    console.log("Welcome to Typescript.")
}

display();          // "Welcome to Typescript."

// Named Function including Parameter & Return Type.

function Sum(x:number, y:number): number
{
    return (x+y);
}

var result= Sum (100, 200);         // 300
console.log(result);

// Another way to print the result of above Named Function.

console.log(Sum(10,20));            // 30

// Anonymous Functions

var Anonymous = function()
{
    console.log("This is an Anonymous Function.");
}

Anonymous();                        // "This is an Anonymous Function."

// Anonymous Function including Parameter & Return Type.

var Add = function (x: number, y: number) : number
{
    return (x+y);
}

var res = Add(101, 202);
console.log(res);                   // 303

// Another way to print the result of the above Anonymous Function.

console.log(Add(99, 100));          // 199


