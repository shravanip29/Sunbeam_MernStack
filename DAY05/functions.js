function f1() {
    console.log("Function f1 executed")
}
f1()


// Default Parameters
function f2(a = 10, b = 20) {
    console.log("Function f2 executed with a =", a, "and b =", b)
}
f2() // Uses default values for both a and b
f2(5) // Overrides a, uses default for b
f2(5, 15) // Overrides both a and b


// Function alias
function add(x, y) {
    return x + y
}
const sum = add 
console.log("Sum using alias:", sum(3, 4)) 


// Anonymous Function
const multiply = function(x, y) {
    return x * y
}
console.log("Product using anonymous function:", multiply(3, 4))


// Arrow Function
const myadd = (x, y) => x + y
console.log("Sum using arrow function:", myadd(5, 6))


const mysqr = n => console.log("Square of", n, "is", n * n)
mysqr(5)


// Higher Order Function
function higherOrderFunction(fn, n1, n2) {
    return fn(n1, n2)
}
function add(a, b) {
    return a + b
}
console.log("Result from higher order function:", higherOrderFunction(add, 10, 20))


function arithmeticExecuter(fn, n1, n2) {
  const res = fn(n1, n2)
  console.log(`Result - ${res}`)
}

arithmeticExecuter((n1, n2) => n1 + n2, 20, 10)
arithmeticExecuter((n1, n2) => n1 - n2, 20, 10)
arithmeticExecuter((n1, n2) => n1 * n2, 20, 10)
arithmeticExecuter((n1, n2) => n1 / n2, 20, 10)