const express = require('express')
const cors = require('cors')
const { hostRoute } = require('./routes/hostRoute')
const userRoute = require('./routes/userRoute')
const path = require('path')

const app = express()

app.set('view engine', 'ejs')
app.set('views', 'views')
app.use(cors())
app.use(express.urlencoded({ extended: false }))
app.use(express.static(path.join(__dirname, 'public')))


app.use('/', hostRoute)
app.use('/', userRoute)

app.use('/', (req, res) => {

    res.status(404).sendFile(path.join(__dirname, 'views/404.html'))
})

app.listen(3000, () => {
    console.log("server started ❤️")
})