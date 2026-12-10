// let heading = document.getElementById("title");
// heading.textContent = "Welcome to JavaScript Basics!";

// document.querySelector("h1").innerHTML = "JavaScript Basics - Updated Heading";

// document.querySelector("h1").style.color = "blue";



// let para = document.querySelector(".para");
// para.textContent = "This paragraph provides information about JavaScript basics.";


//differencce between getElementById and querySelector
// getElementById is used to select an element by its unique ID, while querySelector can select elements using any CSS selector (ID, class, tag, etc.). querySelector returns the first matching element, while getElementById returns the element with the specified ID.

//difference between innerHTML and textContent
// innerHTML retrieves or sets the HTML content of an element, including any nested HTML tags, while textContent retrieves or sets only the text content of an element, ignoring any HTML tags. innerHTML can be used to insert HTML elements, while textContent is safer for inserting plain text without interpreting it as HTML.

// let heading = document.getElementById("title");
// heading.textContent = "Welcome to JavaScript Basics!";
// heading.style.color = "blue";
// heading.style.fontSize = "40px";


// let btn = document.getElementById("btn");
// btn.onclick = function() {
//     heading.style.color = "green";
//     document.body.fontSize = "20px"

// };


// let btn = document.getElementById("btn");
// let msg = document.getElementById("msg");

// btn.addEventListener("click", function() {
//     msg.textContent = "Button clicked!";
//     msg.style.color = "red";
//     msg.style.fontSize = "20px";
// });

// let input = document.getElementById("nameInput");
// let display = document.getElementById("output");

// input.addEventListener("keyup", function() {
//     output.textContent = input.value;
//     output.style.color = "blue";
//     output.style.fontSize = "20px";
// });


// display the lenght of the input value

// let input = document.getElementById("nameInput");
// let display = document.getElementById("count");

// input.addEventListener("input", function() {
//     display.textContent = input.value.length;
//     display.style.color = "blue";
//     display.style.fontSize = "20px";
// });



// Form Event Handling
// let form = document.getElementById("loginForm");
// let result = document.getElementById("result");

// form.addEventListener("submit", function(event) {
//     event.preventDefault(); // Prevent the default form submission
//     let user = document.getElementById("username").value;
//     result.textContent = "Welcome, " + user + "! " + "Form submitted successfully!";
//     result.style.color = "green";
//     result.style.fontSize = "20px";

// });

// form.addEventListener("submit", function(event) {
//     event.preventDefault(); // Prevent the default form submission
//     let user = document.getElementById("username").value;
    
//     if(user == ""){
//         result.textContent = "Username cannot be empty!";
//         result.style.color = "red";
//     } else {
//         result.textContent = "Welcome, " + user + "! " + "Form submitted successfully!";
//         result.style.color = "green";
//         result.style.fontSize = "20px";
//     }

// });


// Template Literals
let name = "John";
let age = 30;
let city = "New York";      

let message = `Hello, my name is ${name}. I am ${age} years old and I live in ${city}.`;
console.log(message);


// destructuring of array
let numbers = [1, 2, 3, 4, 5];
let [a, b, c] = numbers;
console.log(a, b, c);

//destructuring of object
let person = {
    firstName: "John",
    lastName: "Doe",
    age: 30
};  

let {firstName, lastName, age: personAge} = person;
console.log(firstName, lastName, personAge);


//spread operator - it is used to copy the elements of an array or object into a new array or object. It can also be used to combine multiple arrays or objects into one. it is use for deep copy of array and object.
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let combinedArr = [...arr1, ...arr2];
console.log(combinedArr); // Output: [1, 2, 3, 4, 5, 6]

