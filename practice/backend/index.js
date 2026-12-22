const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())



app.get('/about', (req, res) => {
    console.log(req.url)
    res.send({name : "ragini"})

})

app.listen(3000, () => {
    console.log("server start")
})