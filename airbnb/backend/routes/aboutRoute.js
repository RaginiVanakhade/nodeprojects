const aboutRoute = require('express').Router()




aboutRoute.get('/about', (req, res) => {
    console.log(req.url, "about")
    res.send("About Page")
})

module.exports = aboutRoute