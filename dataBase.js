const mongoose = require('mongoose')
const mongoURL = "mongodb://localhost:27017/MyDatabase"

mongoose.connect(mongoURL) // Connectin mongoose with database

const db = mongoose.connection;  // Object representing the Mongodb connection

db.on("connected", ()=> console.log("MongoDb Server connected."))
db.on("disconnected", ()=> console.log("MongoDb server disconnected."))
db.on("error", (err)=> console.log("MongoDb connection Error:", err))

module.exports = db;