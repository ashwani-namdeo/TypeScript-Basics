// Number Datatype

var first : number = 10.01;
var second : number = 0x37CF;
var third : number = 0o377;
var fourth : number = 0b111001;

console.log(first);
console.log(second);
console.log(third);
console.log(fourth);


// String Datatype

var EmpName: string = "Ashwani Namdeo";
var EmpDept: string = "Testing";

console.log(EmpName);
console.log(EmpDept);

var stmt : string = EmpName + " works in " + EmpDept + " department.";
console.log(stmt);


// Boolean Datatype

var b : boolean = true;
console.log(b);


// Void Datatype

function fun(): void
{
    console.log("Hello WOrld.!!");
}


// Null Datatype : Null represents a Variable whose value is undefined.

// var num1 : number = null;
// num1= 100;
// console.log(num1);


// Undefined Datatype : Undefined is a Primitive datatype which denoted uninitialised variable.

// var num2:number= undefined;
// num2= 200;
// console.log(num2);


// Any Datatype : This datatype can hold any type of value (Number, String, Boolean, etc.)

var val : any = "Hello.!!";
console.log(val);

val = false;
console.log(val);

val= 1000;
console.log(val);

function myfunction (x: any, y:any)
{
    console.log (x+y);
}

myfunction(100, 200);                   // 300
myfunction("Ashwani ", "Namdeo");       // Ashwani Namdeo