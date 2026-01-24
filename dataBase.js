const mongoose = require('mongoose')

const mongoURL = (process.env.NODE_ENV=="production") ? 
process.env.MONGO_ATLAS_URL : process.env.MONGO_LOCAL_URL

console.log(`Mongo URL is ${mongoURL}`)

mongoose.connect(mongoURL) // Connectin mongoose with database

const db = mongoose.connection;  // Object representing the Mongodb connection

db.on("connected", ()=> console.log("MongoDb Server connected."))
db.on("disconnected", ()=> console.log("MongoDb server disconnected."))
db.on("error", (err)=> console.log("MongoDb connection Error:", err))

module.exports = db;