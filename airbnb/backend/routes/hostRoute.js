const hostRoute = require('express').Router()


hostRoute.get('/add-home', (req, res, next) => {
    res.render('addHome')
})

const registerHome = []

hostRoute.post('/add-home', (req, res, next) => {
    registerHome.push({ homeName: req.body.homeName })
    res.render('homeadded')
})



exports.hostRoute = hostRoute
exports.registerHome = registerHome
