// Fat Arrow Function

var sum= (x: number, y:number):number=>
{
    return (x+y);
}

console.log (sum(20,30));           // 50


// Parameterless Arrorw Function

var Print= ()=>
{
    console.log ("This is TypeScript");
}

Print();

// or

var Print1= ()=> console.log ("It's TypeScript");
Print1();


// Another example.

var sum= (x: number, y:number)=> 
{
    return (x+y);
}

console.log(sum(10,20));

// or

var sum1= (x:number, y:number)=> x+y;
console.log(sum1(100,200));