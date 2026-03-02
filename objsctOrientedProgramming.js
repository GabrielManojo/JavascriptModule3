// Object-Oriented Programming (OOP) in JavaScript

var purchased1 = {
    shoes: 100,
    stateTax: 1.2,
    totalPrice: function () {
        var calculation = purchased1.shoes * purchased1.stateTax;
        console.log("Total price:", calculation);

    }
};

purchased1.totalPrice();


var purchased2 = {
    shoes: 50,
    stateTax: 1.2,
    totalPrice: function () {
        var calculation = purchased2.shoes * purchased2.stateTax;
        console.log("Total price:", calculation);

    }
};
purchased2.totalPrice();



var purchased1 = {
    shoes: 100,
    stateTax: 1.2,
    totalPrice: function () {
        var calculation = this.shoes * this.stateTax;
        console.log("Total price:", calculation);

    }
};

purchased1.totalPrice();


var purchased2 = {
    shoes: 50,
    stateTax: 1.2,
    totalPrice: function () {
        var calculation = this.shoes * this.stateTax;
        console.log("Total price:", calculation);

    }
};
purchased2.totalPrice();

