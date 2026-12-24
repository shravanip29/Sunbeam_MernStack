// synchronous function -- calling program will wait until the fn is completed.
//  all JS fns are by default synchronous fns

function getMessage() {
    return "Hello World";
}

console.log("App started");

const message = getMessage();
console.log(message);

console.log("App ended");