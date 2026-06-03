var y= 10;                  // Global Variable
let y= 11;                  // Global Variable
function f1 ()
{
    if (true)
    {
        let a= 101;         // This can be accessed only within the Code Block where it is declared.
        var x= 100;         // This can be accessed within the Function where it is declared.
        console.log(x);     // This is Fine
    }
    console.log(a);     // Error
    console.log(x);     // This is fine
}

console.log(x);     // Error
console.log(y);     // This is Fine
console.log(a);     // Error
