// this varable is avalable in the entire program
let name = "Evan"; 

if (name == "Evan") {
    name = "Berna"; // name is still accessible here
    // this variable is only accessible inside this code block
    let hellostatement = "Hello, " + name; 
    console.log(hellostatement);
} // after the if block completes, the hellostatement is no longer accessable

// the line below wull throw an error 

console.log(name);