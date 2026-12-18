const mysql = require('mysql')
const { DB_USER, DB_PASSWORD } = process.env
if (!DB_USER || !DB_PASSWORD || DB_USER.toLowerCase() === 'root') {
    throw new Error('Configure DB_USER (non-root) and DB_PASSWORD')
}
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: DB_USER,
    password: DB_PASSWORD,
    database: process.env.DB_NAME || 'cuyunuiversity'
})
module.exports = db
