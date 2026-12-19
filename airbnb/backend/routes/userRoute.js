const userRoute = require('express').Router()
const path = require('path')






userRoute.get('/add-home', (req, res) => {
    console.log(req.url, "user 😍")
    res.sendFile(path.join(__dirname, '../views/addHome.html'))
})

userRoute.get('/add-added', (req, res) => {
    console.log(req.url, "user 😍")
    console.log("clicking correctly")
    res.sendFile(path.join(__dirname, '../views/homeadded.html'))
})


module.exports = userRoute