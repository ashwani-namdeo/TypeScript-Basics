// function greet(greetingmsg: string, name:string): string
// {
//     return (greetingmsg + " " + name);
// }

// console.log(greet("Hello", "John"));


function greet(greetingmsg: string, ...name:string[]): string
{
    return (greetingmsg + " " + name.join(", "));
}

console.log(greet("Hello", "John"));                      // Hello John
console.log(greet("Hello"));                              // Hello
console.log(greet("Hi", "Jane", "Smith"));                // Hi Jane, Smith

