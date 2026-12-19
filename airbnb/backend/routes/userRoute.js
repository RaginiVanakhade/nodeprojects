const userRoute = require('express').Router()
const path = require('path')



userRoute.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/home.html'))
})

module.exports = userRoute