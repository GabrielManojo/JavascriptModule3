//Var keyword

//1. we Can access a variable declared with var before its
// initialization
// as long as the var variable is Eventually initialized.
//Anywhere in our code
// console.log(user);

//2. we can re-declare a variable declared with var
// as many times as we want in the same scope.
// var user = "Mary Jane";
// var user = "John Doe";
// var user = "Patricia Smith";

// console.log(user);

// var user;


//Let keyword

//1. we cannot access a variable declared with let before its initialization
// console.log(user); Error!
// let user;

//2. we can initialize a variable declared with let without assigning it a
//value
// let user;
// console.log(user); //undefined


//3. we cannot re-declare a variable declared with let in the same scope
// let user = "Mary Jane";  identifier 'user' has already been declared Error!

//4. But we can re-assign a variable declared with let
// user = "Mary Jane";
// console.log(user); //Mary Jane



//Const keyword

//1. we cannot access a variable declared with const before its initialization
//console.log(user); Error! Cannot access 'user' before initialization
//const user;

//2. We can't access a variable declared with const before its initialization
// console.log(user); //Error! Cannot access 'user' before initialization
// const user = "John Doe";

//3. we cannot re-declare a variable declared with const in the same scope

// user = "Mary Jane"; //Error! Assignment to constant variable. We can't re-assign a variable declared with const