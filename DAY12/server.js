const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const{success, error} = require('./util')
const usersRouter = require('./users')
const booksRouter = require('./books')

const app = express()
app.use(express.json())
app.use("/users",usersRouter)
app.use("/books", booksRouter)

// error handling middleware 
app.use((err, req, res) => {
    console.log("ERROR: ", err)
    res.json(error(err.message))
})

app.listen(process.env.PORT, (err) => {
    console.log(`server started at port ${process.env.PORT}`)
})