const arr1 = [] // array in JS
arr1.push(1)
arr1.push(2)
arr1.push(3)
arr1.push(4)
arr1.push(5)
arr1.push(6)

console.log(arr1)

for(let i = 0; i < arr1.length; i++) {
    console.log(arr1[i])
}

for(let e of arr1) {
    console.log(e)
}

arr1.forEach((e) => console.log(e))

// map function
const arr2 = arr1.map((e) => e * e)
console.log(arr2)

arr1.map((e) => e * e).forEach((e) => console.log(e))

// filter function
arr1.filter((e) => e > 20).forEach((e) => console.log(e))

// display squares of each odd number from arr1
const arr3 = arr1
    .filter((e) => e%2 != 0)
    .map((e) => e * e)
console.log("After using both map and filter functions, arr3 is", arr3) 


// splice (to delete)
arr1.splice(1,2)
console.log(arr1)

// splice (to add)
arr1.splice(1, 0, 2, 3)
console.log(arr1)