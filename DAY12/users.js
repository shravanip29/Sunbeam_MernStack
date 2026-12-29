const express = require('express')
const db = require('./db')
const router = express.Router()
const jwt = require('jsonwebtoken')
require('dotenv').config()
const {success, error} = require('./util')
const {authenticate, authorize} = require('./auth')
const bcrypt = require('bcrypt')

router.post("/signin",async(req, res) => {
    const{email, password} = req.body
    const sql = "SELECT * FROM users WHERE email=?"
    const [rows] = await db.execute(sql, [email])

    if (rows.length == 0) {
        res.json(error("Invalid email or password"))
        return
    }

    // if user found in db, compare its password
    const user = rows[0]
    const encPasswd = user.passwd 
    const isMatch = bcrypt.compare(password, encPasswd)
    if(isMatch) {
        const token = jwt.sign({id: user.id, role: user.role}, process.env.JWT_SECRET)
        res.json(success({token, id: user.id, name: user.name, email: user.email}))
    }
    else {
        res.json(error("Invalid email or password"))
    }
})

router.patch("/changePasswd/:newPasswd", authenticate, async(req, res) => {
    const sql = "UPDATE users SET passwd=? WHERE id=?"
    const encPasswd = await bcrypt.hash(req.params.newPasswd, 10)
    const [results] = await db.execute(sql, [encPasswd, req.user.id])
    res.json(success(`Password changed: ${results.affectedRows}`))
})

router.get("/profile", authenticate, async(req, res) => {
    const sql = "SELECT * FROM users WHERE id=?"
    const [rows] = await db.execute(sql, [req.user.id])
    const user = {...rows[0], passwd: "*********"}
    //delete user["passwd"]
    res.json(user)
})

module.exports = router