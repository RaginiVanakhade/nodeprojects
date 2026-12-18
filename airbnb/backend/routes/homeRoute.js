const HomeRouter = require('express').Router()
const path = require('path')



HomeRouter.get('/home', (req, res) => {
    console.log(req.url, "working✅")
    res.sendFile(path.join(__dirname, '../views/home.html'))
})



module.exports = HomeRouter
