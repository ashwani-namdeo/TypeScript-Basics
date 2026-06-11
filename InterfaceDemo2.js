"use strict";
class C1 {
    a;
    b;
    x;
    y;
    constructor(a, b, x, y) {
        this.a = a;
        this.b = b;
        this.x = x;
        this.y = y;
    }
    sum() {
        return (this.a + this.b);
    }
    sub() {
        return (this.x - this.y);
    }
}
var result = new C1(10, 20, 50, 40);
console.log(result.sum()); // 30
console.log(result.sub()); // 10
