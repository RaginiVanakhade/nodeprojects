const express = require('express')
const cors = require('cors')
const HomeRouter = require('./routes/homeRoute')
const aboutRoute = require('./routes/aboutRoute')

const app = express()
app.use(cors())
app.use('/', HomeRouter)
app.use('/', aboutRoute)

app.listen(3000, () => {
    console.log("server started ❤️")
})