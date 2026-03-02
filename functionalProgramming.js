// Functional Programming Example

var currecy1 = 100;
var currecy2 = 0;
var exchangeRate = 1.2;

function exchangeCurrency(amount, rate) {
    return amount * rate;
}

currecy2 = exchangeCurrency(currecy1, exchangeRate);
console.log(currecy2);
