const hostRoute = require('express').Router()
const path = require('path')



hostRoute.get('/', (req, res) => {
    console.log(req.url, "working✅")
    res.sendFile(path.join(__dirname, '../views/home.html'))
})



module.exports = hostRoute
