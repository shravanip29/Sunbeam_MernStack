// nodejs mysql connectivity

// import mysql2 package & collect all exported symbols in "mysql" object.
const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

async function displayAllUsers() {
    try {
        // establish db connection
        /*
        const db = await mysql.createConnection({
            host: "localhost",
            port: 3306,
            user: "root",
            password: "shravani",
            database: "books"
        })*/

        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_DATABASE
        })

        // execute sql query on db and collect result
        const [rows, cols] = await db.execute("SELECT * FROM users")
        // display the result
        console.log(rows) // assign: display all records one by one using loop
        console.log("---------------------------------------")
        console.log(cols)

        // close the db connection
        await db.end()
    }
    catch(error) {
        console.log("ERROR:", error.message)
    }
}

displayAllUsers()