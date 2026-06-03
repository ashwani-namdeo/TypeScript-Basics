// How to declare a Two Dimensional Array in TypeScript.

var myArray : number [][] = [ [10, 20], [30, 40], [50, 60] ];
console.log(myArray);

// Accessing the elements of the Two Dimensional Array.

console.log(myArray[0][0]); // Output: 10
console.log(myArray[0][1]); // Output: 20
console.log(myArray[1][0]); // Output: 30
console.log(myArray[1][1]); // Output: 40
console.log(myArray[2][0]); // Output: 50
console.log(myArray[2][1]); // Output: 60

// How to declare a Two Dimensional Array in TypeScript with Multiple Data Types.

var myArray2 : (number | string) [] [] = [ [10, "Hello"], [20, "World"], [30, "TypeScript"] ];
console.log(myArray2);

// Accessing the elements of the Two Dimensional Array with Multiple Data Types.

console.log(myArray2[0][0]); // Output: 10
console.log(myArray2[0][1]); // Output: Hello
console.log(myArray2[1][0]); // Output: 20
console.log(myArray2[1][1]); // Output: World
console.log(myArray2[2][0]); // Output: 30
console.log(myArray2[2][1]); // Output: TypeScript

// how to read the elements of a Two Dimensional Array using for loop.

console.log("Reading the elements of the Two Dimensional Array using for loop:");
for (var i = 0; i < myArray2.length; i++)
{
    for (var j = 0; j < myArray2[i].length; j++)
    {
        console.log(myArray[i][j]);
    }

}

// how to read the elements of a Two Dimensional Array using for loop using in operator.

console.log("Reading the elements of the Two Dimensional Array using for loop using in operator:");
for (var p in myArray2)
{
    for (var q in myArray2[p])
    {
        console.log(myArray2[p][q]);
    }
}

