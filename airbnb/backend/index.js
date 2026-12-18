const express = require('express')
const cors = require('cors')
const HomeRouter = require('./routes/homeRoute')
const aboutRoute = require('./routes/aboutRoute')
const path = require('path')

const app = express()
app.use(cors())
app.use(express.static(path.join(__dirname, 'public')))


app.use('/', HomeRouter)
app.use('/', aboutRoute)

app.use('/', (req, res) => {

    res.status(404).sendFile(path.join(__dirname, 'views/error.html'))
})

app.listen(3000, () => {
    console.log("server started ❤️")
})