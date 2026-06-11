class Bank
{
    rateofintetest: number = 10;

    roi(): number
    {
        return this.rateofintetest; // 10- Default value
    }
}

class BankX
{
    roi(): number                   // Overriding
    {
        return 10.5;
    }
}

class BankY
{
    roi(): number                   // Overriding
    {
        return 12.5;
    }
}

var bank= new Bank();
console.log(bank.rateofintetest);

var x= new BankX();
console.log(x.roi());               // 10.5

var y= new BankY();
console.log(y.roi());               // 12.5
