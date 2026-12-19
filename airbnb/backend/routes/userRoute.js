const userRoute = require('express').Router()
const path = require('path')






userRoute.get('/add-home', (req, res) => {
    console.log(req.url, "user 😍")
    res.sendFile(path.join(__dirname, '../views/addHome.html'))
})

module.exports = userRoute