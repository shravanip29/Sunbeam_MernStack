/* 
let x = document.getElementById("heading");

console.log(x); 

// 1. innerHTML
let x = document.getElementById("heading");

x.innerHTML = "Welcome to JavaScript"; */

//inheriting html elements using innerHTML
let x = document.getElementById("heading");

x.innerHTML = "<i>Hello JavaScript</i>";


// 2. textContent
let y = document.getElementById("heading");

y.textContent = "Learning DOM";