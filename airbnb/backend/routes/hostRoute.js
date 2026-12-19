const hostRoute = require('express').Router()


hostRoute.get('/add-home', (req, res) => {
    res.render('addHome')
})

const registerHome = []

hostRoute.post('/add-home', (req, res) => {
    registerHome.push({
        homeName: req.body.homeName,
        price: req.body.price,
        location: req.body.location,
        rating: req.body.rating,
        photoUrl: req.body.photourl
    })
    res.render('homeadded')
})



exports.hostRoute = hostRoute
exports.registerHome = registerHome
