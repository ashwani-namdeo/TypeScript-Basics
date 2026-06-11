"use strict";
class Employee {
    eid;
    ename;
    deptno;
    constructor(eid, ename, deptno) {
        this.eid = eid;
        this.ename = ename;
        this.deptno = deptno;
    }
    setData(eid, ename, deptno) {
        this.eid = eid;
        this.ename = ename;
        this.deptno = deptno;
    }
    display() {
        console.log(this.eid);
        console.log(this.ename);
        console.log(this.deptno);
    }
}
//var emp= new Employee();        // Object Creation
// emp.eid= 101;
// emp.ename= "John";
// emp.deptno= 10;
// emp.setData(102, "Scott", 11);
var emp = new Employee(103, "Smith", 12);
emp.display();
