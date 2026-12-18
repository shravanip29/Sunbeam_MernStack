/*  Develop a Student Management System using JavaScript Objects, Arrays and Array Methods.
    Create an array of student objects containing the following information:
        id
        name
        email
        course
        marks
        city
        isActive */

const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
];

// Q1. Display all student records
console.log("All Students:")
students.forEach((student) => console.log(student))


// Q2. Display only the name, email and course of each student using the map() method.
const studentInfo = students.map((student) => {
    return {
        name: student.name,
        email: student.email,
        course: student.course,
    }
})

console.log("\nStudent Info (Name, Email, Course):")
studentInfo.forEach((info) => console.log(info))


// Q3. Display all students enrolled in the MERN Stack course using the filter() method.
const mernStudents = students.filter((student) => student.course === "MERN Stack")

console.log("\nStudents enrolled in MERN Stack:")
mernStudents.forEach((student) => console.log(student))


// Q4. Display all students who have scored more than 75 marks using the filter() method.
const highScorers = students.filter((student) => student.marks > 75)

console.log("\nStudents who scored more than 75 marks:")
highScorers.forEach((student) => console.log(student))


// Q5. Find the student whose ID is 3 using the find() method.
const studentWithId3 = students.find((student) => student.id === 3)
console.log("\nStudent with ID 3:")
console.log(studentWithId3)


// Q6. Sort students by their marks in descending order using the sort() method.
const sortedStudents = [...students].sort((a, b) => b.marks - a.marks)
console.log("\nStudents sorted by marks (descending):")
sortedStudents.forEach((student) => console.log(student))


// Q7. Display the names of all students in uppercase using the map() method.
const upperCaseNames = students.map((student) => student.name.toUpperCase())
console.log("\nStudent names in uppercase:")
console.log(upperCaseNames)
