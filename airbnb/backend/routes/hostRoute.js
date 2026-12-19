const hostRoute = require('express').Router()
const path = require('path')



hostRoute.get('/add-home', (req, res, next) => {
    res.sendFile(path.join(__dirname, '../views/addHome.html'))
})

const registerHome = []

hostRoute.post('/add-home', (req, res, next) => {
    registerHome.push({ homeName: req.body.homeName })
    res.sendFile(path.join(__dirname, '../views/homeadded.html'))
})



exports.hostRoute = hostRoute
exports.registerHome = registerHome
