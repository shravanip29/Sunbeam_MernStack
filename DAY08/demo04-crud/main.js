const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

// create mysql connection pool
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

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null;
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function updatePassword(userId, newPassword) {
    try {
        const sql = "UPDATE users SET passwd = ? WHERE id = ?"
        const [result] = await db.execute(sql, [newPassword, userId])
        return result.affectedRows
    }
    catch(error) {
        console.log("ERROR: ", error)
    }
}

async function main() {
    try {
        /*const users = await getAllUsers()
        console.log(users)  

        const email = 'nilesh@gmail.com'
        const user = await getUserByEmail(email)
        if(user != null)
            console.log("Found: ", user)
        else    
            console.log("User not found") */

        const count = await updatePassword(1, 'admin#123')
        console.log("Passwords changed: ", count)

    }
    catch(error) {
        console.log("ERROR: ", error)
    }
    finally {
        await db.end()
    }
}

main()