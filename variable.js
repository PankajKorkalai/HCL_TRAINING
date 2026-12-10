var name = "Alice";
var age = 30;

console.log("Name: " + name);
console.log("Age: " + age);

// Let advantages over var
// 1. Block scope: Variables declared with let are limited to the block, statement, or expression in which they are used, while var is function-scoped.
// 2. No hoisting: Variables declared with let are not hoisted to the top of their scope, unlike var.

let city = "New York";
const country = "USA";

console.log("City: " + city);
console.log("Country: " + country);

//Cost advantages over var and let
// 1. Immutability: Constants declared with const cannot be reassigned, providing a safeguard against accidental changes.
// 2. Block scope: Like let, const is also block-scoped, which helps in maintaining cleaner and more predictable code.

const pi = 3.14159;
console.log("Value of Pi: " + pi);


//typeof
let mobile = 999999;
let price = 15000;
let isAvailable = true;

console.log("Type of mobile: " + typeof mobile);
console.log("Type of price: " + typeof price);
console.log("Type of isAvailable: " + typeof isAvailable);


//function
function greet(name) {
    return "Hello, " + name + "!";
}


function add(a,b){
    console.log("Sum: " + (a + b));
}


add(5, 10);
add(20, 30);


//arrow function
const multiply = (x, y) => {
    return x * y;
};

console.log("Product: " + multiply(4, 5));
console.log("Product: " + multiply(6, 7));

const divide = (a, b) => a / b;
console.log("Division: " + divide(20, 4));
console.log("Division: " + divide(15, 3));


const add = (a,b) => a+b;
console.log("Addition: " + add(10, 5));
console.log("Addition: " + add(20, 30));