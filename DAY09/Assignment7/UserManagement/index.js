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

async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function getUserById(userId) {
    try {
        const sql = "SELECT * FROM users WHERE user_id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows[0] || null 
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null 
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function createUser(user_id, name, email, password, phone, designation, role, status) {
    try {
        const sql = "INSERT INTO users (user_id, name, email, password, phone, designation, role, status)VALUES     (?,?,?,?,?,?,?,?)"
        const [result] = await db.execute(sql, [user_id, name, email, password, phone, designation, role, status])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function updateUser(userId, name, phone, designation) {
    try {
        const sql = "UPDATE users SET name = ?, password = ?, designation = ? WHERE user_id = ?"
        const [result] = await db.execute(sql, [name, phone, designation, userId])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function updateUserStatus(userId, status) {
    try {
        const sql = "UPDATE users SET status = ? WHERE user_id = ?"
        const [result] = await db.execute(sql, [status, userId])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function deleteUser(userId) {
    try {
        const sql = "DELETE FROM users WHERE user_id = ?"
        const [result] = await db.execute(sql, [userId])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}


async function main() {
    try {
        /*
        // 1. get all users
        const users = await getAllUsers()
        console.log(users)

        // 2. get user by id
        const users = await getUserById(1)
        if(users != null)
            console.log(users)
        else    
            console.log("User not found")

        // 3. get user by email
        const users = await getUserByEmail("rahul@gmail.com")
        if(users != null)
            console.log(users)
        else    
            console.log("User not found")

        // 4. create user
        const count = await createUser(7, 'Raj Patil', 'raj@gmail.com', 'hashed_password7', 1234567890, 'Student', 'student', 'active')
        console.log("Rows affected: " , count) 

        // 5. update user
        const count = await updateUser(7, 'Shravani Patil', 1234532911, 'Trainer')
        console.log("Rows affected: ", count) 

        // 6. update user status
        const count = await updateUserStatus(7, 'inactive')
        console.log("Rows affected: ", count) */

        // 7. delete user
        const count = await deleteUser(7)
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