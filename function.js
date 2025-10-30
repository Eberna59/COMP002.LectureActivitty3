// 3 ways to decalre a function

//method 1
// when calling method 1 function, it should be defined first
const printHelloWorld = function() {
    // activates inside the function block
    console.log("printHElloWorld() called!");
    console.log("Hello");
    console.log("World");
}; // <- remember to terminate withe a semicolon

printHelloWorld(); // calls the function printHelloWorld()

//method 2
// when calling method 2 function in can bedefined after its called 
function printHelloWorld2() {
    console.log("printHelloWorld2() is called");
} // <- this method does not reqire a semicolon

printHelloWorld2(); // calls the function printHelloWorld2()

// method 3 : arrow notation
const printHelloWorld3 = () =>{
    console.log("printHelloWorld3() is called");
}; // terminate withe a semicolon

printHelloWorld3()

//************************************ */
// function with a paramater

function printHelloWorld4(name) {
    console.log("Hello, " + name);
} // scope note: the variable "name" no longer exicst when the function

printHelloWorld4("Johnathen");
printHelloWorld4("Victor");
printHelloWorld4("Brandon");
printHelloWorld4("Zachary");
printHelloWorld4("Sam");
printHelloWorld4("Jeanne");
printHelloWorld4("Kameron");
printHelloWorld4("Evan");

