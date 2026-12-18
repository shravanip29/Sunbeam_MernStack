const p1 = {} // object in JS
console.log(p1)
console.log(typeof p1)
p1.name = "anil"
p1.age = 30
console.log(p1)

const p3 = {}
p3["name"] = "Ramesh"
p3["age"] = 34
p3["city"] = "mumbai"
p3.mobile = "9876543211"
console.log(p3)

const p4 = new Object()
p4.name = "Suresh"
p4.age = 36
p4["city"] = "pune"
console.log(p4)

const p1 = {
  // properties(key:value)
  name: "anil",
  age: 32,
  mobile: "9876543210",
}
console.log(p1)

const p2 = {
  name: "mukesh",
  age: 34,
  city: "pune",
}
p2.mobile = "9876543210"
console.log(p2)

// constructor function
function Person(name = "", age = 0) {
  this.name = name
  this.age = age
}

const p1 = new Person()
console.log(p1)

const p2 = new Person("anil", 32)
console.log(p2)

const p3 = new Person("mukesh", 34)
p3.mobile = "9876543210"
console.log(p3)

const p4 = new Person("Ramesh", 36)
p4.city = "pune"
console.log(p4)