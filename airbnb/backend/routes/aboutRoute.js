const aboutRoute = require('express').Router()
const path = require('path')






aboutRoute.get('/about', (req, res) => {
    console.log(req.url, "about 😍")
    res.sendFile(path.join(__dirname, '../views/about.html'))
})

module.exports = aboutRoute