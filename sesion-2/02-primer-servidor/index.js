const express = require('express')
const path = require('path')

const app = express()

const PORT =  process.env.PORT || 8000

app.get('/', (req, res) => {
    res.send('Saludos desde el servidor!')
})

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})