"use strict";
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
}
class Employee extends Person {
    empno;
    constructor(name, empno) {
        super(name);
        this.empno = empno;
    }
    displaydata() {
        console.log(this.empno);
        console.log(this.name);
    }
}
var emp = new Employee("John", 101);
emp.displaydata();
