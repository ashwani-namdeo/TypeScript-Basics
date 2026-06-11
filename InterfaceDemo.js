"use strict";
var emp = {
    empName: "John",
    empID: 101,
    empSal: 50000,
    dispData() {
        console.log(this.empName + " " + this.empID + " " + this.empSal);
    }
};
console.log(emp.empID);
console.log(emp.empName);
console.log(emp.empSal);
console.log(emp.dispData());
