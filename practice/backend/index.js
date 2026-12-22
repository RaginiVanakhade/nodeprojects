const express = require('express')
const cors = require('cors')
const loginauth = require('./controllers/auth/logincontroller.js')

const app = express()
app.use(cors())
app.use(express.json());



app.post('/login', loginauth)


app.get('/', (req, res) => {
    res.send("hello world")
})

app.listen(3000, () => {
    console.log("server start")
})