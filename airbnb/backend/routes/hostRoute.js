const hostRoute = require('express').Router()
const path = require('path')



hostRoute.get('/add-home', (req, res, next) => {
    res.sendFile(path.join(__dirname, '../views/addHome.html'))
})

hostRoute.post('/add-home', (req, res, next) => {
    console.log("input value : ", req.body)
    res.sendFile(path.join(__dirname, '../views/homeadded.html'))
})



module.exports = hostRoute
