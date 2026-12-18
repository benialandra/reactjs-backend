const express = require('express')
const BodyParser = require('body-parser')
const app = express()
const port = 8008
const db = require('./connection')
const response = require('./response')


app.use(BodyParser.json())

app.get('/', (req, res) => {
    const sql = "select * from mahasiswa"
    db.query(sql, (error, result) => {
        if (error) return res.status(500).send('Gagal membaca data')
        response(200, result, "get all data", res)
    })
})
app.get('/find', (req, res) => {
    const nim = req.query.nim
    if (typeof nim !== 'string' || !/^[0-9]{1,32}$/.test(nim)) {
        return res.status(400).send('NIM tidak valid')
    }
    const sql = 'SELECT * FROM mahasiswa WHERE nim = ?'
    db.query(sql, [nim], (error, result) => {
        if (error) return res.status(500).send('Gagal membaca data')
        response(200, result, "find data", res)
    })
})
// Authentication and profile updates are not implemented.
app.post('/login', (req, res) => res.sendStatus(501))
app.put('/username', (req, res) => res.sendStatus(501))
app.listen(port, process.env.BIND_HOST || '127.0.0.1', () => {
    console.log(`Example app listening on port ${port}`)
})