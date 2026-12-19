const userRoute = require('express').Router()
const path = require('path')






userRoute.get('/user', (req, res) => {
    console.log(req.url, "user 😍")
    res.sendFile(path.join(__dirname, '../views/about.html'))
})

module.exports = userRoute