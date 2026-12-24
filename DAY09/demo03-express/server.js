const express = require('express')
const dotenv = require('dotenv')
dotenv.config()

const app = express()

app.use(express.json())
// the JSON in HTTP request body is parsed, and
// converted into JS object i.e. req.body

// REST api/endpoint -- Express route
app.get("/", (req, res) => {
    res.send("Hello from Express JS!")    
})

app.get("/greet", (req, res) => {
    res.send("Good morning!!")
})

app.get("/product", (req, res) => {
    res.json({
        id: 1,
        title: "iPhone 18 Pro",
        price: 120000
    })
})

app.post("/product", (req,res) => {
    console.log("new product received:", req.body)
    res.send("Product Saved")
})

app.listen(process.env.PORT, (err) => {
    if(!err)
        console.log(`server started at port ${process.env.PORT}`)
    else
        console.log("server error:", err)
}) 