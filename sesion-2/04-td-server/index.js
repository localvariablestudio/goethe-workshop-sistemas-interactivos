const express = require('express')
const path = require('path')

const app = express()

const PORT =  process.env.PORT || 8000

app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json())

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

let lastValue = null

app.post('/random', (req, res) => {
    console.log(req.body.value)
    lastValue = req.body.value
    res.json({ received: req.body })
})

app.post('/td', (req, res) => {
    res.send(lastValue)
})


app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})