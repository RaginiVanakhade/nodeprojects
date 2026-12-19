const hostRouter = require('express').Router()
const path = require('path')



hostRouter.get('/home', (req, res) => {
    console.log(req.url, "working✅")
    res.sendFile(path.join(__dirname, '../views/home.html'))
})



module.exports = hostRouter
