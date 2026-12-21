// Changing CSS using JavaScript
/*
// 1. Changing text color
let x = document.getElementById("heading");

x.style.color = "red";


// 2. Changing background color
let x = document.getElementById("heading");

x.style.backgroundColor = "yellow"; */


// 3. Changing multiple CSS properties
function changeStyle() {
    let x = document.getElementById("heading");

    x.style.color = "blue";
    x.style.backgroundColor = "yellow";
    x.style.fontSize = "40px";
    x.style.textAlign = "center"; 
}