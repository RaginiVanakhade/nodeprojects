const HomeRouter = require('express').Router()



HomeRouter.get('/home', (req, res) => {
    console.log(req.url, "working✅")
    res.send("Hello, World! my home ")
})



module.exports = HomeRouter
