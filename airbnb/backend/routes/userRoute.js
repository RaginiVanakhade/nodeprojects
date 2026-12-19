const userRoute = require('express').Router()
const path = require('path')

const { registerHome} = require('./hostRoute')

userRoute.get('/', (req, res) => {
    res.render('home', { registerHome : registerHome })
})

module.exports = userRoute