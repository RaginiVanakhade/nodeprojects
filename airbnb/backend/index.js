const express = require('express')
const cors = require('cors')
const hostRouter = require('./routes/hostRoute')
const userRoute = require('./routes/userRoute')
const path = require('path')

const app = express()
app.use(cors())
app.use(express.static(path.join(__dirname, 'public')))


app.use('/', hostRouter)
app.use('/', userRoute)

app.use('/', (req, res) => {

    res.status(404).sendFile(path.join(__dirname, 'views/404.html'))
})

app.listen(3000, () => {
    console.log("server started ❤️")
})