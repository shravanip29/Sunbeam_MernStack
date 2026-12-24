const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    connectionLimit: 10,
    waitForConnections: true
})

async function getAllCourses() {
    try {
        const [rows] = await db.execute("SELECT * FROM courses")
        return rows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null 
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function createCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours, status){
    try{
        const sql = "INSERT INTO courses VALUES (?, ?, ?, ?, ?, ?, ?)"
        const [rows] = await db.execute(sql, [courseId, courseName, description, startDate, endDate, totalPlannedHours, status])
        return rows.affectedRows
    }
    catch(error){
        console.error("ERROR: ", error)
    }
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours){
    try{
        const sql = "UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours, courseId])
        return rows.affectedRows
    }
    catch(error){
        console.error("ERROR: ", error)
    }
}

async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
        const [result] = await db.execute(sql, [status, courseId])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id = ?"
        const [result] = await db.execute(sql, [courseId])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function getCourseByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await db.execute(sql, [status])
        return rows[0] || null 
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}


async function main() {
    try {
        /*
        // 1. get all courses
        const course = await getAllCourses()
        console.log(course)

        // 2. get course by id
        const course = await getCourseById(1)
        if(course != null)
            console.log(course) 
        else    
            console.log("User not found")  
        
        // 3. create course
        const count = await createCourse(8, 'NLP', 'Natural Language Processing', '2026-12-24', '2027-02-24', 150.00, 'planned')
        console.log("Rows affected: " , count) 

        // 4. update course
        const count = await updateCourse(8, "nlp", "natural language processing", "2027-05-01", "2027-07-30", 120)
        console.log("Rows affected:", count) 

        // 5. update course status
        const count = await updateCourseStatus(6, "planned")
        console.log("Rows affected:", count) 

        // 6. delete course
        const count = await deleteCourse(8)
        console.log("Rows affected:", count) */

        // 7. get course by status
        const course = await getCourseByStatus("planned")
        console.log("Course:", course)
    }
    catch(error){
        console.log("ERROR: ", error)
    }
    finally {
        await db.end()
    }
}

main()