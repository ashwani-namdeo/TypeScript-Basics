class Person
{
    name : string | undefined;

    constructor (name:string)
    {
        this.name = name;
    }

}

class Employee extends Person
    {
        empno: number;

        constructor(name: string, empno: number)
        {
            super(name);
            this.empno = empno;
        }

        displaydata(): void
        {
            console.log(this.empno);
            console.log(this.name);
        }
    }

var emp= new Employee ("John", 101);
emp.displaydata();