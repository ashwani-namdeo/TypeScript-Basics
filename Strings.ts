let mystring1 = "Welcome..";

var mystring: string = "Welcome to Typescript.";

// Functions that can be performed on a String.
// 1. charAt() - Used to find the character for a specific Index Value.

console.log(mystring.charAt(0));        // "W"
console.log(mystring.charAt(10));       // " "
console.log(mystring.charAt(4));        // "o"
console.log(mystring.charAt(2));        // "l"

// 2. concat() - Used to join 2 strings.

var str1: string = "Welcome";
var str2: string = " To Typescript";
var str3: string=  " Language";
console.log(str1.concat(str2));                     // "Welcome to Typescript"
console.log(str1.concat(str2).concat(str3));        // "Welcome to Typescript Language"

// 3. replace() - Used to replace a character.

var str: string = "TypeScript Programming Language";
console.log(str.replace('i', '#'));             // TypeScr#pt Programming Language (Will Replace only in the 1st occurance in Typescript but the same function will replace all the occurances in Java.)
console.log(str.replace('Type', 'Java'));       // JavaScript Programming Language

// 4. split() - This will split the entire string into multiple pieces based on the delimeter or separators.

var fruits : string = "Apple Banana Orange Pineapple";
console.log(fruits.split(' '));                 // [ 'Apple', 'Banana', 'Orange', 'Pineapple' ]
console.log(fruits.split(' ', 1));              // [ 'Apple' ]
console.log(fruits.split(' ', 2));              // [ 'Apple', 'Banana' ]
console.log(fruits.split(' ', 3));              // [ 'Apple', 'Banana', 'Orange' ]
console.log(fruits.split(' ', 4));              // [ 'Apple', 'Banana', 'Orange', 'Pineapple' ]


var fruits : string = "Apple,Banana,Orange,Pineapple";
console.log(fruits.split(','));                 // [ 'Apple', 'Banana', 'Orange', 'Pineapple' ]
console.log(fruits.split(',', 1));              // [ 'Apple' ]
console.log(fruits.split(',', 2));              // [ 'Apple', 'Banana' ]
console.log(fruits.split(',', 3));              // [ 'Apple', 'Banana', 'Orange' ]
console.log(fruits.split(',', 4));              // [ 'Apple', 'Banana', 'Orange', 'Pineapple' ]

// 5. substring() - Used to extract a portion of string from the original string.

str = "Welcome to my Typescript Lesson."
console.log(str.substring(0, 11));              // "Welcome to"
console.log(str.substring(2, 20));              // "lcome to my Typesc"

// 6. toUpperCase() And toLowerCase() - Used to convert the String to Upper Case or Lower Case.

console.log(str.toUpperCase());                 // "WELCOME TO MY TYPESCRIPT LESSON."
console.log(str.toLowerCase());                 // "welcome to my typescript lesson."

// 7. trim() - Used to trim a string.

str = "    WELCOME_12    ";
console.log(str.trim());                        // "WELCOME_12"
console.log(str.trimRight());                   // Deprecated Function
console.log(str.trimLeft());                    // Deprecated Function
console.log(str.trimStart());                   // "WELCOME_12"
console.log(str.trimEnd());                     // 

