"use strict";
class Bank {
    rateofintetest = 10;
    roi() {
        return this.rateofintetest; // 10- Default value
    }
}
class BankX {
    roi() {
        return 10.5;
    }
}
class BankY {
    roi() {
        return 12.5;
    }
}
var bank = new Bank();
console.log(bank.rateofintetest);
var x = new BankX();
console.log(x.roi()); // 10.5
var y = new BankY();
console.log(y.roi()); // 12.5
