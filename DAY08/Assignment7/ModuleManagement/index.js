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

async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules")
        return rows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null 
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function getModuleByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows || null 
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function createModule(moduleId, courseId, moduleName, description, totalPlannedHours, status){
    try{
        const sql = "INSERT INTO modules VALUES (?, ?, ?, ?, ?, ?)"
        const [rows] = await db.execute(sql, [moduleId, courseId, moduleName, description, totalPlannedHours, status])
        return rows.affectedRows
    }
    catch(error){
        console.error("ERROR: ", error)
    }
}

async function updateModule(moduleId, name, description, totalPlannedHours){
    try{
        const sql = "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?"
        const [rows] = await db.execute(sql, [name, description, totalPlannedHours, moduleId])
        return rows.affectedRows
    }
    catch(error){
        console.error("ERROR: ", error)
    }
}

async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
        const [result] = await db.execute(sql, [status, moduleId])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id = ?"
        const [result] = await db.execute(sql, [moduleId])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}


async function main() {
    try {
        /*
        // 1. get all modules
        const modules = await getAllModules()
        console.log(modules) 

        // 2. get module by id
        const modules = await getModuleById(1)
        console.log(modules) 

        // 3. get module by course
        const module = await getModuleByCourse(1)
        console.log(module) 

        // 4. create module
        const count = await createModule(8, 4, 'AI', 'Artificial Intelligence', 50.00, 'planned')
        console.log("Rows affected: ", count)

        // 5. update module
        const count = await updateModule(8, 'ai', 'artificial intelligence', 40.00)
        console.log("Rows affected: ", count) 

        // 6. update module status
        const count = await updateModuleStatus(8, 'ongoing')
        console.log("Rows affected: ", count) */

        // 7. delete module
        const count = await deleteModule(8)
        console.log("Rows affected: ", count)
    }
    catch(error){
        console.log("ERROR: ", error)
    }
    finally {
        await db.end()
    }
}

main()