const userRoute = require('express').Router()
const path = require('path')

const { registerHome} = require('./hostRoute')

userRoute.get('/', (req, res) => {
    console.log(registerHome , "working value comming")
    res.sendFile(path.join(__dirname, '../views/home.html'))
})

module.exports = userRoute